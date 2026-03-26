/**
 * 애플리케이션 전역 설정 객체를 생성한다.
 * 환경변수를 로드하고 검증한 뒤 불변 객체로 반환한다.
 */
import { loadEnvFile, validateEnv } from "./env.js";

// 런타임에서 공통으로 사용할 설정 객체를 만든다.
export function createConfig(options = {}) {
  const { env = process.env, envFilePath } = options;

  // 설정 생성 전에 환경변수를 먼저 주입한다.
  loadEnvFile({
    envFilePath,
    envTarget: env
  });

  // 필요한 값이 빠졌는지 즉시 확인한다.
  validateEnv(env);

  return Object.freeze({
    discord: Object.freeze({
      token: env.DISCORD_TOKEN,
      clientId: env.DISCORD_CLIENT_ID,
      guildId: env.DISCORD_GUILD_ID ?? ""
    })
  });
}
