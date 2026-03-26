/**
 * 애플리케이션 서비스 계층을 조합한다.
 * 런타임 모듈이 사용할 서비스들을 한곳에서 생성해 주입한다.
 */
import { commands } from "../commands/index.js";
import { createCommandService } from "./command-service.js";

// 현재 설정을 바탕으로 서비스 묶음을 생성한다.
export function createServices({ config } = {}) {
  return Object.freeze({
    commandService: createCommandService({ commands, config })
  });
}
