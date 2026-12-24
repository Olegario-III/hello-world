
import { useEffect } from "react";

import { Canvas, Circle } from "@shopify/react-native-skia";

import {
    cancelAnimation,
    useSharedValue,
    withRepeat,
    withTiming,
} from "react-native-reanimated";

export default function GameCanvas() {

  // Starting vertical position of our ball
  const ballY = useSharedValue(90);

  useEffect(() => {

    // Animate the ball up and down
    ballY.value = withRepeat(
      withTiming(210, {
        duration: 700,
      }),
      -1,
      true
    );

    return () => {
      cancelAnimation(ballY);
    };

  }, [ballY]);

  return (
    <Canvas style={{ width: 300, height: 300 }}>

      <Circle
        cx={150}
        cy={ballY}
        r={40}
        color="orange"
      />

    </Canvas>
  );
}
