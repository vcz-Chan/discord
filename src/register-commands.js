/**
 * 슬래시 커맨드를 디스코드에 등록한다.
 * 현재 설정을 읽어 길드 전용 또는 글로벌 명령으로 반영한다.
 */
import { REST, Routes } from "discord.js";
import { createConfig } from "./config/index.js";
import { createServices } from "./services/index.js";

// 현재 설정과 서비스 기준으로 등록 대상 커맨드를 준비한다.
async function main() {
  const config = createConfig();
  const services = createServices({ config });
  const rest = new REST({ version: "10" }).setToken(config.discord.token);
  const { clientId, guildId } = config.discord;
  const { definitions } = services.commandService;

  // 테스트 길드가 있으면 반영이 빠른 길드 명령으로 우선 등록한다.
  if (guildId) {
    await rest.put(Routes.applicationGuildCommands(clientId, guildId), {
      body: definitions
    });

    console.log(`Registered ${definitions.length} guild command(s).`);
    return;
  }

  await rest.put(Routes.applicationCommands(clientId), {
    body: definitions
  });

  console.log(`Registered ${definitions.length} global command(s).`);
}

// 등록 중 오류가 나면 종료 코드만 남기고 종료한다.
main().catch((error) => {
  console.error("Failed to register commands.");
  console.error(error);
  process.exitCode = 1;
});
