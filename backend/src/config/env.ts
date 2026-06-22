import * as fs from "fs";
import * as path from "path";

const envFileCandidates = [
    path.resolve(process.cwd(), ".env"),
    path.resolve(__dirname, "../../.env"),
];

function parseEnvLine(line: string) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) {
        return null;
    }

    const separatorIndex = trimmed.indexOf("=");
    if (separatorIndex === -1) {
        return null;
    }

    const key = trimmed.slice(0, separatorIndex).trim();
    let value = trimmed.slice(separatorIndex + 1).trim();

    if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
    ) {
        value = value.slice(1, -1);
    }

    return key ? { key, value } : null;
}

for (const envPath of envFileCandidates) {
    if (!fs.existsSync(envPath)) {
        continue;
    }

    const envContent = fs.readFileSync(envPath, "utf8");
    for (const line of envContent.split(/\r?\n/)) {
        const parsed = parseEnvLine(line);
        if (parsed && process.env[parsed.key] === undefined) {
            process.env[parsed.key] = parsed.value;
        }
    }
    break;
}
