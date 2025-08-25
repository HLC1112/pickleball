const fs = require('fs-extra');
const yaml = require('js-yaml');
const ejs = require('ejs');
const path = require('path');

// --- 模板与输出文件的映射关系 ---
const componentFileMap = [
  { template: 'component.domain.ejs', suffix: '_U9_DOMAIN.ts' },
  { template: 'component.control.ejs', suffix: '_control.ts' },
  { template: 'component.vue.ejs', suffix: '.vue' },
  // API 和 Store 文件为占位符
];
const actionFileMap = [
    // [核心修正1] 修正 outputPath，使其生成固定的、与组件关联的 API 文件名
    { 
      template: 'action.api.ejs', 
      outputPath: (data) => `U2_components/P_2/P_2_C_9/P_2_C_9_U3_API.ts` // 硬编码到关联的UI组件目录
    },
    { 
      template: 'action.store.ejs', 
      outputPath: (data) => `U4_stores/Y_2.ts` 
    },
];

async function generate(yamlPath) {
  if (!yamlPath) {
    console.error('错误: 请提供 YAML 定义文件的路径。');
    return;
  }

  console.log(`▶️  正在处理: ${yamlPath}`);
  const yamlContent = fs.readFileSync(yamlPath, 'utf8');
  const data = yaml.load(yamlContent);

  if (yamlPath.includes('.component.yaml')) {
    // --- 生成 UI 组件 ---
    const { componentId } = data;
    const outputDir = path.resolve(__dirname, `../U2_components/P_2/${componentId}`);
    fs.ensureDirSync(outputDir);
    console.log(`  📂 组件目录: ${outputDir}`);

    for (const file of componentFileMap) {
      const templatePath = path.resolve(__dirname, 'templates', file.template);
      const templateContent = fs.readFileSync(templatePath, 'utf8');
      const outputCode = ejs.render(templateContent, { component: data });
      const outputPath = path.join(outputDir, `${componentId}${file.suffix}`);
      fs.writeFileSync(outputPath, outputCode);
      console.log(`  ✅ [组件] 已生成: ${path.basename(outputPath)}`);
    }

  } else if (yamlPath.includes('.action.yaml')) {
    // --- 生成业务逻辑 (Action/API/Store) ---
    console.log(`  ⚙️  正在生成业务逻辑: ${data.serviceName}`);

     for (const file of actionFileMap) {
      const templatePath = path.resolve(__dirname, 'templates', file.template);
      const templateContent = fs.readFileSync(templatePath, 'utf8');
      const outputCode = ejs.render(templateContent, { service: data, api: data.executionFlow.find(s => s.step === 'callApi').api });
      
      // 使用函数动态确定输出路径
      const relativeOutputPath = file.outputPath(data);
      const absoluteOutputPath = path.resolve(__dirname, '..', relativeOutputPath);
      fs.ensureDirSync(path.dirname(absoluteOutputPath)); // 确保目录存在
      
      fs.writeFileSync(absoluteOutputPath, outputCode);
      console.log(`  ✅ [服务] 已生成/覆盖: ${relativeOutputPath}`);
    }

  } else {
    console.error(`错误: 未知的文件类型。请确保文件名包含 '.component.yaml' 或 '.action.yaml'`);
  }
}

// 主执行逻辑
async function main() {
    const yamlFilePath = process.argv[2];
    await generate(yamlFilePath);
    console.log('\n🎉 代码生成流程完毕！');
}

main().catch(console.error);