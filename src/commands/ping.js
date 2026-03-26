/**
 * 봇 응답 상태를 확인하는 기본 커맨드다.
 * 가장 단순한 형태로 동작 여부를 점검할 때 사용한다.
 */
import { SlashCommandBuilder } from "discord.js";

export const pingCommand = {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Replies with Pong."),
  // 봇이 응답 가능하다는 신호로 간단한 문자열을 반환한다.
  async execute(interaction) {
    await interaction.reply("Pong.");
  }
};
