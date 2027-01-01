import { Box } from '@/components/atoms/box';
import { Text } from '@/components/atoms/text';
import { TAG } from '@/constants/tag';
import packet from './settlement.module.css';
import kiosk from './kiosk.module.css';
import sheet from './approval.module.css';

const marks = {
  idle: ['전송 대기', 'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2'],
  busy: ['전송 중', 'M3 12h18m-7-7 7 7-7 7'],
  ok: ['성공', 'M3 12l6 6L21 6'],
  halt: ['영구 실패', 'M12 3a9 9 0 1 0 .01 0M8.5 8.5l7 7m0-7-7 7'],
  retry: ['재시도', 'M4 10a8 8 0 1 1 2 7M4 4v6h6'],
};

export function Glyph({ path }: { path: string }) {
  return (
    <svg aria-hidden='true' viewBox='0 0 24 24'>
      <path d={path} />
    </svg>
  );
}

function result(step: number, row: number) {
  if (step <= row) return 'idle';
  if (step < row + 4) return 'busy';
  if (row === 0) return 'ok';
  if (row === 1) return 'halt';
  if (step < 8) return 'retry';
  return step === 8 ? 'busy' : 'ok';
}

export function Settlement({ step }: { step: number }) {
  return ['A', 'B', 'C'].map((tag, row) => {
    const status = result(step, row);
    const [label, path] = marks[status];
    return (
      <Box
        className={packet.packet}
        data-state={status}
        data-resend={step === 8}
        key={tag}
      >
        <Text as={TAG.SPAN} className={packet.item}>
          <Glyph path='M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h5' />
          정산 {tag}
        </Text>
        <Box className={packet.wire} aria-hidden='true'>
          <Box className={packet.dot} />
        </Box>
        <Text as={TAG.SPAN} className={packet.output}>
          <Glyph path={path} />
          {label}
        </Text>
      </Box>
    );
  });
}

const screens = [
  '키오스크 모드',
  '다운로드 중',
  '설치 시작',
  '설치 화면 실행 실패',
  '키오스크 복구 완료',
];

export function Kiosk({ step }: { step: number }) {
  return (
    <Box
      className={kiosk.terminal}
      data-release={step === 2 || step === 3}
      data-restored={step === 4}
    >
      <Box className={kiosk.display}>
        <svg viewBox='0 0 24 24' aria-hidden='true' className={kiosk.lock}>
          <path d='M7 11V8a5 5 0 0 1 10 0v3' />
          <rect x='4' y='11' width='16' height='11' rx='2' />
          <circle cx='12' cy='16' r='1' />
        </svg>
        <Text as={TAG.SPAN}>{screens[step]}</Text>
        <Box className={kiosk.meter} aria-hidden='true'>
          <Box data-active={step > 0} />
        </Box>
      </Box>
    </Box>
  );
}

export function Approval({ step }: { step: number }) {
  const approved = step >= 4;
  const seen = step === 2 || step === 5;
  return (
    <>
      <Box className={sheet.approval} data-sent={step > 0}>
        <Text className={sheet.title}>기안서</Text>
        <Box className={sheet.line} />
        <Box className={sheet.line} />
        <Box className={sheet.line} />
        <Box className={sheet.line} />
        <Text as={TAG.SPAN} className={sheet.seal} aria-hidden={!approved}>
          승인
        </Text>
      </Box>
      <Box className={sheet.alert} aria-hidden={!seen}>
        <Glyph path='M4 17h16l-2-3V9a6 6 0 1 0-12 0v5zM10 20q2 3 4 0' />
        <Text as={TAG.SPAN}>
          {approved ? '다음 결재자에게 알림' : '첫 결재자에게 알림'}
        </Text>
      </Box>
    </>
  );
}
