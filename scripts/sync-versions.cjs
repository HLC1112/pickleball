// scripts/sync-versions.js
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

console.log('🔄 开始同步 package.json 依赖版本 (模块化)...');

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

    let updated = false;
    for (const libName in masterVersions) {
        const masterVersion = String(masterVersions[libName]); // 确保是字符串
        if (packageJson.dependencies && packageJson.dependencies[libName]) {
            if (packageJson.dependencies[libName].replace(/[\^~]/g, '') !== masterVersion) {
                packageJson.dependencies[libName] = masterVersion;
                console.log(`  -> 已更新 ${libName} 至版本 ${masterVersion}`);
                updated = true;
            }
        }
        if (packageJson.devDependencies && packageJson.devDependencies[libName]) {
             if (packageJson.devDependencies[libName].replace(/[\^~]/g, '') !== masterVersion) {
                packageJson.devDependencies[libName] = masterVersion;
                console.log(`  -> 已更新 ${libName} 至版本 ${masterVersion} (dev)`);
                updated = true;
            }
        }
    }

    if (updated) {
        fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + '\n');
        console.log('\n✨ package.json 版本同步完成！请重新运行 "npm install" 来安装正确的依赖版本。');
    } else {
        console.log('\n✅ package.json 中的版本已是最新，无需同步。');
    }

} catch (error) {
    console.error('脚本执行出错:', error);
    process.exit(1);
}