/**
 * 디스코드 봇 런타임을 초기화한다.
 * 클라이언트를 만들고 이벤트와 백그라운드 잡을 연결한다.
 */
import { Client, GatewayIntentBits } from "discord.js";
import { registerEvents } from "../events/index.js";
import { startJobs } from "../jobs/index.js";

// 디스코드 클라이언트를 만들고 실행 제어 함수를 반환한다.
export function createBot({ config, services }) {
  const client = new Client({
    // 슬래시 커맨드 처리에 필요한 최소 인텐트만 활성화한다.
    intents: [GatewayIntentBits.Guilds]
  });

  // 런타임 시작 전에 이벤트 리스너를 모두 연결한다.
  registerEvents({ client, services });
  let stopJobs = () => {};

  return {
    client,
    // 로그인 이후에 백그라운드 잡도 함께 시작한다.
    async start() {
      await client.login(config.discord.token);
      stopJobs = startJobs({ client, config, services });
    },
    // 종료 시 잡을 먼저 정리한 뒤 클라이언트를 닫는다.
    async stop() {
      stopJobs();
      client.destroy();
    }
  };
}
