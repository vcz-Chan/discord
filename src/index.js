/**
 * 애플리케이션의 진입점을 담당한다.
 * 공통 설정과 서비스를 생성한 뒤 봇 실행을 시작한다.
 */
import { createBot } from "./bot/index.js";
import { createConfig } from "./config/index.js";
import { createServices } from "./services/index.js";

// 실행에 필요한 공통 의존성을 먼저 구성한다.
const config = createConfig();
const services = createServices({ config });
const bot = createBot({ config, services });

// 초기화가 끝나면 디스코드 로그인과 잡 실행을 시작한다.
bot.start().catch((error) => {
  console.error("Failed to log in.");
  console.error(error);
  process.exitCode = 1;
});
