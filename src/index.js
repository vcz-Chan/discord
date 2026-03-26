import { Client, Events, GatewayIntentBits } from "discord.js";
import { commandHandlers } from "./commands.js";
import { getConfig } from "./config.js";

const { token } = getConfig();

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Logged in as ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) {
    return;
  }

  const handler = commandHandlers[interaction.commandName];

  if (!handler) {
    await interaction.reply({
      content: "Unknown command.",
      ephemeral: true
    });
    return;
  }

  try {
    await handler(interaction);
  } catch (error) {
    console.error(`Command failed: ${interaction.commandName}`);
    console.error(error);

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
});

client.login(token).catch((error) => {
  console.error("Failed to log in.");
  console.error(error);
  process.exitCode = 1;
});
