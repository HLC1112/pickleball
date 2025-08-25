#!/bin/bash

# 文件路径: scripts/upload_frontend_telemetry.sh
# 描述: 此脚本负责解析 E2E JUnit XML 测试报告，并上报到本地 OpenSearch。

# --- Configuration ---
# 【修复】定义两个候选的 OpenSearch URL
OPENSEARCH_URL_HOST="http://host.docker.internal:9200"
OPENSEARCH_URL_LOCALHOST="http://localhost:9200"
INDEX_NAME="frontend-test-results"
TEST_REPORTS_PATH="build/test-results/e2e"

# --- Helper Functions ---
print_header() {
    echo "========================================================================"
    echo "  $1"
    echo "========================================================================"
}

check_opensearch() {
    # 【修复】依次尝试两个 URL，直到找到可用的一个
    if curl -s --head --connect-timeout 5 "$OPENSEARCH_URL_HOST" | head -n 1 | grep "200 OK" > /dev/null; then
        OPENSEARCH_URL=$OPENSEARCH_URL_HOST
        echo "✅ 成功连接到本地OpenSearch实例于 $OPENSEARCH_URL"
    elif curl -s --head --connect-timeout 5 "$OPENSEARCH_URL_LOCALHOST" | head -n 1 | grep "200 OK" > /dev/null; then
        OPENSEARCH_URL=$OPENSEARCH_URL_LOCALHOST
        echo "✅ 成功连接到本地OpenSearch实例于 $OPENSEARCH_URL"
    else
        echo "❌ 无法连接到OpenSearch实例。请确保您的docker-compose环境正在运行。"
        exit 1
    fi
}

# --- Main Logic ---
print_header "📊 上报前端遥测数据到本地DEP (OpenSearch)"
check_opensearch

# 查找所有XML报告
XML_FILES=$(find "$TEST_REPORTS_PATH" -name "*.xml")

if [ -z "$XML_FILES" ]; then
    echo "❌ 错误: 在预设路径 '$TEST_REPORTS_PATH' 下未找到任何 E2E JUnit XML 测试报告。"
    echo "   数据上报中止。"
    exit 1
fi

echo "✅ 成功找到了以下测试报告，准备上传:"
echo "$XML_FILES"
echo ""

# 确保索引存在于OpenSearch中
curl -s -X PUT "$OPENSEARCH_URL/$INDEX_NAME" -H 'Content-Type: application/json' -d'
{
  "mappings": {
    "properties": {
      "timestamp": { "type": "date" },
      "job_id": { "type": "keyword" },
      "test_suite": { "type": "keyword" },
      "test_case": { "type": "keyword" },
      "duration_sec": { "type": "float" },
      "status": { "type": "keyword" },
      "error_message": { "type": "text" },
      "browser_logs": { "type": "text" },
      "network_logs": { "type": "text" }
    }
  }
}
'
echo "" # for newline

# 逐个处理XML文件
for file in $XML_FILES; do
    JSON_PAYLOAD=$(awk '
    BEGIN { RS="<testcase"; FS="\"" }
    /name=/ && /classname=/ {
        test_case_name = $2;
        class_name = $4;
        time_as_number = $6 + 0;
        status = "PASSED";
        error_message = "";
        
        if ($0 ~ /<failure/) {
            status = "FAILED";
            match($0, /message="([^"]*)"/, arr);
            error_message = arr[1];
            gsub(/\\/, "\\\\", error_message); gsub(/"/, "\\\"", error_message); gsub(/\n/, "\\n", error_message); gsub(/\r/, "\\r", error_message); gsub(/\t/, "\\t", error_message);
        }

        printf "{\"index\":{}}\n";
        printf "{";
        printf "\"timestamp\":\"%s\",", strftime("%Y-%m-%dT%H:%M:%SZ", systime());
        printf "\"job_id\":\"local-run-%s\",", ENVIRON["GITHUB_RUN_ID"] ? ENVIRON["GITHUB_RUN_ID"] : "manual";
        printf "\"test_suite\":\"%s\",", class_name;
        printf "\"test_case\":\"%s\",", test_case_name;
        printf "\"duration_sec\":%f,", time_as_number;
        printf "\"status\":\"%s\",", status;
        printf "\"error_message\":\"%s\"", error_message;
        printf "}\n";
    }
    ' "$file")

    printf "%s\n" "$JSON_PAYLOAD" | curl -s -X POST "$OPENSEARCH_URL/$INDEX_NAME/_bulk" -H 'Content-Type: application/x-ndjson' --data-binary @-
    echo "  - 已处理并上传报告: $file"
done

echo ""
print_header "✅ 前端数据上报完成"