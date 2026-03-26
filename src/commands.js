import { SlashCommandBuilder } from "discord.js";

export const commandDefinitions = [
  new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Replies with Pong."),
  new SlashCommandBuilder()
    .setName("hello")
    .setDescription("Says hello to the user who called the command.")
].map((command) => command.toJSON());

export const commandHandlers = {
  async ping(interaction) {
    await interaction.reply("Pong.");
  },

  async hello(interaction) {
    await interaction.reply(`Hello, ${interaction.user.username}.`);
  }
};
