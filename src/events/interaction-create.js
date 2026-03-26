/**
 * 슬래시 커맨드 인터랙션 이벤트를 정의한다.
 * 실제 실행은 서비스 계층에 위임하고 오류 응답만 여기서 처리한다.
 */
import { Events } from "discord.js";

// 인터랙션 생성 이벤트 핸들러를 만든다.
export function createInteractionCreateEvent({ commandService }) {
  return {
    name: Events.InteractionCreate,
    async execute(interaction) {
      // 슬래시 커맨드가 아닌 인터랙션은 현재 처리 대상에서 제외한다.
      if (!interaction.isChatInputCommand()) {
        return;
      }

      try {
        const handled = await commandService.execute(interaction);

        // 등록되지 않은 커맨드는 사용자에게 즉시 안내한다.
        if (!handled) {
          await interaction.reply({
            content: "Unknown command.",
            ephemeral: true
          });
        }
      } catch (error) {
        console.error(`Command failed: ${interaction.commandName}`);
        console.error(error);

        // 이미 응답한 인터랙션이면 후속 응답으로 오류를 전달한다.
        if (interaction.replied || interaction.deferred) {
          await interaction.followUp({
            content: "Something went wrong while running that command.",
            ephemeral: true
          });
          return;
        }

        await interaction.reply({
          content: "Something went wrong while running that command.",
          ephemeral: true
        });
      }
    }
  };
}
