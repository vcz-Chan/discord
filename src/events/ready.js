/**
 * 봇 준비 완료 이벤트를 정의한다.
 * 로그인 이후 기본 상태를 콘솔에 남길 때 사용한다.
 */
import { Events } from "discord.js";

export const readyEvent = {
  name: Events.ClientReady,
  once: true,
  // 준비가 끝난 클라이언트 식별 정보를 출력한다.
  async execute(client) {
    console.log(`Logged in as ${client.user.tag}`);
  }
};
