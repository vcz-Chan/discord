/**
 * .env 파일 로드와 환경변수 검증을 담당한다.
 * 외부 패키지 없이 최소 기능만 직접 처리한다.
 */
import fs from "node:fs";
import path from "node:path";

const DEFAULT_ENV_FILE = path.resolve(process.cwd(), ".env");

// .env 파일을 읽어 아직 비어 있는 환경변수만 주입한다.
export function loadEnvFile({
  envFilePath = DEFAULT_ENV_FILE,
  envTarget = process.env
} = {}) {
  if (!fs.existsSync(envFilePath)) {
    return;
  }

  const content = fs.readFileSync(envFilePath, "utf8");

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (!line || line.startsWith("#")) {
      continue;
    }

    const separatorIndex = line.indexOf("=");

    if (separatorIndex === -1) {
      continue;
    }

    const key = line.slice(0, separatorIndex).trim();
    let value = line.slice(separatorIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    if (!envTarget[key]) {
      envTarget[key] = value;
    }
  }
}

// 실행에 반드시 필요한 환경변수가 모두 있는지 검증한다.
export function validateEnv(env) {
  // 현재 단계에서는 꼭 필요한 키만 명시적으로 검증한다.
  const requiredKeys = ["DISCORD_TOKEN", "DISCORD_CLIENT_ID"];
  const missingKeys = requiredKeys.filter((key) => !env[key]);

  if (missingKeys.length > 0) {
    throw new Error(
      `Missing required environment variable(s): ${missingKeys.join(", ")}`
    );
  }
}
