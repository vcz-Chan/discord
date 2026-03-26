/**
 * 인사 응답용 예시 커맨드다.
 * 호출한 사용자의 이름을 포함해 간단히 응답한다.
 */
import { SlashCommandBuilder } from "discord.js";

export const helloCommand = {
  data: new SlashCommandBuilder()
    .setName("hello")
    .setDescription("Says hello to the user who called the command."),
  // 호출한 사용자에게 인사 메시지를 반환한다.
  async execute(interaction) {
    await interaction.reply(`Hello, ${interaction.user.username}.`);
  }
};
