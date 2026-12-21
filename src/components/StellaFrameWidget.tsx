import { useEffect } from 'react';
import { Box } from '@chakra-ui/react';

const SCRIPT_SRC = 'https://app.stellaframe.com/widget.js';

interface StellaFrameWidgetProps {
  id: string;
  kind: string;
}

// The script finds widgets added after it loads, so it only needs loading once.
const StellaFrameWidget = ({ id, kind }: StellaFrameWidgetProps) => {
  useEffect(() => {
    if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return <Box width="100%" data-stellaframe={id} data-sf-kind={kind} />;
};

export default StellaFrameWidget;
