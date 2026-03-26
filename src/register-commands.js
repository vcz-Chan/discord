import { REST, Routes } from "discord.js";
import { commandDefinitions } from "./commands.js";
import { getConfig } from "./config.js";

async function main() {
  const { token, clientId, guildId } = getConfig();
  const rest = new REST({ version: "10" }).setToken(token);

  if (guildId) {
    await rest.put(Routes.applicationGuildCommands(clientId, guildId), {
      body: commandDefinitions
    });

    console.log(`Registered ${commandDefinitions.length} guild command(s).`);
    return;
  }

  await rest.put(Routes.applicationCommands(clientId), {
    body: commandDefinitions
  });

  console.log(`Registered ${commandDefinitions.length} global command(s).`);
}

main().catch((error) => {
  console.error("Failed to register commands.");
  console.error(error);
  process.exitCode = 1;
});
