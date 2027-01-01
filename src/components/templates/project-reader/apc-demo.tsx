import dynamic from 'next/dynamic';
import { useEffect, useState, type ComponentType } from 'react';
import { Box } from '@/components/atoms/box';
import { Button } from '@/components/atoms/button';
import { Text } from '@/components/atoms/text';

type Props = { index: number };

const pending = '모의 실행을 불러오는 중입니다.';

function RecoverExample({ index }: Props) {
  const [Demo, setDemo] = useState<ComponentType<Props>>();
  const [attempt, retry] = useState(0);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    import('@/components/organisms/apc-example/apc-example').then(
      (m) => {
        if (live) setDemo(() => m.ApcExample);
      },
      () => {
        if (live) setFailed(true);
      }
    );
    return () => {
      live = false;
    };
  }, [attempt]);
  if (Demo) return <Demo index={index} />;
  return (
    <Box className='example-recovery'>
      <Text role='status'>
        {failed ? '모의 실행을 불러오지 못했습니다.' : pending}
      </Text>
      <Button
        className='story-more'
        aria-disabled={!failed}
        onClick={() => {
          if (!failed) return;
          setFailed(false);
          retry(attempt + 1);
        }}
      >
        다시 시도
      </Button>
    </Box>
  );
}

export const ApcDemo = dynamic<Props>(
  () =>
    import('@/components/organisms/apc-example/apc-example').then(
      (m) => m.ApcExample,
      () => RecoverExample
    ),
  {
    loading: () => (
      <Text role='status' className='example-recovery'>
        {pending}
      </Text>
    ),
  }
);
