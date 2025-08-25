// scripts/check-versions.js
const fs = require('fs');
const path = require('path');
const toml = require('toml');

// Helper function to find all .toml files recursively
const findTomlFiles = (startPath) => {
    let results = [];
    try {
        const filesAndDirs = fs.readdirSync(startPath);
        for (const item of filesAndDirs) {
            const itemPath = path.join(startPath, item);
            const stat = fs.statSync(itemPath);
            if (stat.isDirectory()) {
                results = results.concat(findTomlFiles(itemPath));
            } else if (item.endsWith('.toml')) {
                results.push(itemPath);
            }
        }
    } catch (error) {
        console.error(`Error reading directory ${startPath}:`, error);
    }
    return results;
};

console.log('🔍 开始检查 package.json 依赖版本 (模块化)...');

try {
    const configDir = path.join(__dirname, '..', 'U8_config');
    const tomlFilePaths = findTomlFiles(configDir);

    if (tomlFilePaths.length === 0) {
        throw new Error(`在 ${configDir} 目录中没有找到 .toml 配置文件。`);
    }

    let masterVersions = {};
    // 读取并合并所有 toml 文件中的版本定义
    for (const filePath of tomlFilePaths) {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        const config = toml.parse(fileContent);
        if (config.versions) {
            // 修正 key 中的下划线为中划线以匹配 package.json
            for (const key in config.versions) {
                const correctedKey = key.replace(/_/g, '-');
                masterVersions[correctedKey] = config.versions[key];
            }
        }
    }

    // 读取 package.json
    const packageJsonPath = path.join(__dirname, '..', 'package.json');
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
    const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies };

    let hasError = false;
    for (const libName in masterVersions) {
        if (dependencies[libName]) {
            const masterVersion = String(masterVersions[libName]); // 确保是字符串
            const currentVersion = dependencies[libName].replace(/[\^~]/g, '');

            if (masterVersion !== currentVersion) {
                console.error(`❌ 版本不一致: ${libName}。期望版本: ${masterVersion}，当前版本: ${currentVersion}`);
                hasError = true;
            } else {
                console.log(`✅ ${libName}@${masterVersion} 版本一致。`);
            }
        }
    }

    if (hasError) {
        console.error('\n🔥 依赖版本检查失败！请运行 "npm run sync:versions" 命令同步版本。');
        process.exit(1);
    } else {
        console.log('\n✨ 所有依赖版本均符合规范！');
    }

} catch (error) {
    console.error('脚本执行出错:', error);
    process.exit(1);
}