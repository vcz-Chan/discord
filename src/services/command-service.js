/**
 * 커맨드 조회와 실행을 서비스 형태로 감싼다.
 * 이벤트 계층이 커맨드 구현 세부사항을 몰라도 되게 만든다.
 */
export function createCommandService({ commands }) {
  const commandMap = new Map(
    commands.map((command) => [command.data.name, command])
  );

  return Object.freeze({
    definitions: commands.map((command) => command.data.toJSON()),
    // 커맨드 이름으로 실행 대상을 찾아 실제 핸들러를 호출한다.
    async execute(interaction) {
      const command = commandMap.get(interaction.commandName);

      if (!command) {
        return false;
      }

      await command.execute(interaction);
      return true;
    }
  });
}
