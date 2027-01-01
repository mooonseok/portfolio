'use client';

import { useEffect, useState, type ComponentType } from 'react';
import { Box } from '@/components/atoms/box';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';
import { MEDIA } from '@/constants/breakpoint';
import { TAG } from '@/constants/tag';
import { useMediaQuery } from '@/hooks/use-media-query';
import { Approval, Glyph, Kiosk, Settlement } from './apc-scenes';
import styles from './apc-example.module.css';

type Step = [message: string, action: string, delay?: number];

const sending = '항목별 응답을 확인합니다.';
const waiting = '첫 결재자의 승인을 기다립니다.';
const reset = '다시 해보기';

const examples: { Scene: ComponentType<{ step: number }>; steps: Step[] }[] = [
  {
    Scene: Settlement,
    steps: [
      ['정산 3건을 보낼 준비가 됐습니다.', '3건 전송'],
      [sending, '전송 중', 180],
      [sending, '전송 중', 180],
      [sending, '전송 중', 360],
      [sending, '전송 중', 180],
      [sending, '전송 중', 180],
      [sending, '전송 중', 120],
      ['정산 C만 다시 보낼 수 있습니다.', '1건 재전송'],
      ['정산 C만 다시 보냅니다.', '재전송 중', 880],
      ['C는 성공했고, 영구 실패한 B는 재전송에서 제외했습니다.', reset],
    ],
  },
  {
    Scene: Kiosk,
    steps: [
      ['설치 화면이 열리지 않는 상황을 재현합니다.', '업데이트'],
      ['다운로드 중에는 잠금을 유지합니다.', '진행 중', 1200],
      ['설치 직전에 잠금을 해제합니다.', '진행 중', 890],
      ['설치가 중단됐습니다.', '진행 중', 990],
      ['현장 기기가 다시 키오스크 모드로 돌아왔습니다.', reset],
    ],
  },
  {
    Scene: Approval,
    steps: [
      ['두 단계로 결재하는 예시 문서입니다.', '기안하기'],
      ['두 단계로 결재하는 예시 문서입니다.', '기안하기', 300],
      [waiting, '중간 승인'],
      [waiting, '중간 승인', 300],
      [waiting, '중간 승인', 420],
      ['첫 승인이 끝나고 다음 결재자에게 차례가 넘어갔습니다.', reset],
    ],
  },
];

export function ApcExample({ index }: { index: number }) {
  const { Scene, steps } = examples[index];
  const [step, setStep] = useState(0);
  const reduced = useMediaQuery(MEDIA.REDUCED_MOTION);
  const [message, action, delay] = steps[step];
  const done = step === steps.length - 1;

  useEffect(() => {
    if (!delay) return;
    const timer = window.setTimeout(
      () => setStep(step + 1),
      reduced ? 0 : delay
    );
    return () => window.clearTimeout(timer);
  }, [delay, reduced, step]);

  function advance() {
    if (delay) return;
    let next = done ? 0 : step + 1;
    while (reduced && steps[next][2]) next++;
    setStep(next);
  }

  return (
    <>
      <Box className={styles.machine}>
        <Scene step={step} />
      </Box>
      <Box className={styles.runbar}>
        <Text className={styles.live} aria-live='polite' aria-atomic='true'>
          {message}
        </Text>
        <Button
          className={styles.runExample}
          aria-disabled={delay ? true : undefined}
          onClick={advance}
        >
          <Text as={TAG.SPAN}>{action}</Text>
          <Glyph
            path={
              done ? 'M3 10a9 9 0 1 1 1 7M3 3v7h7' : 'M3 12h17m-7-7 7 7-7 7'
            }
          />
        </Button>
      </Box>
    </>
  );
}
