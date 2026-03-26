/**
 * 이벤트 모듈을 디스코드 클라이언트에 연결한다.
 * 각 이벤트의 실행 방식에 따라 once 또는 on으로 등록한다.
 */
import { createInteractionCreateEvent } from "./interaction-create.js";
import { readyEvent } from "./ready.js";

// 이벤트 정의를 모아 클라이언트에 일괄 등록한다.
export function registerEvents({ client, services }) {
  const events = [
    readyEvent,
    createInteractionCreateEvent({
      commandService: services.commandService
    })
  ];

  // 이벤트 성격에 따라 1회 실행 또는 반복 실행으로 구분해 연결한다.
  for (const event of events) {
    const listener = (...args) => event.execute(...args);

    if (event.once) {
      client.once(event.name, listener);
      continue;
    }

    client.on(event.name, listener);
  }
}
