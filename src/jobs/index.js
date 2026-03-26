/**
 * 백그라운드 잡의 시작점을 제공한다.
 * 정기 작업이 필요해질 때 이 배열에 잡 모듈을 추가하면 된다.
 */
const jobs = [];

// 등록된 모든 잡을 시작하고 종료 함수를 반환한다.
export function startJobs(context = {}) {
  const stopHandlers = jobs.map((job) => job.start(context));

  return () => {
    // 종료 시 각 잡이 반환한 정리 함수를 순서대로 실행한다.
    for (const stop of stopHandlers) {
      stop?.();
    }
  };
}
