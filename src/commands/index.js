/**
 * 애플리케이션에서 사용하는 커맨드 목록을 모은다.
 * 서비스 계층과 등록 스크립트가 공통으로 이 목록을 사용한다.
 */
import { helloCommand } from "./hello.js";
import { pingCommand } from "./ping.js";

export const commands = [pingCommand, helloCommand];
