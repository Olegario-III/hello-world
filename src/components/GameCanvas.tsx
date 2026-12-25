import { Canvas, Circle } from "@shopify/react-native-skia";
import { Pressable, StyleSheet } from "react-native";

import {
  useFrameCallback,
  useSharedValue,
} from "react-native-reanimated";

export default function GameCanvas() {

  // Ball position
  const ballY = useSharedValue(80);

  // Ball velocity
  const  velocityY = useSharedValue(80);

  // Game physics
  const gravity = 1200;

  // Ground position
  const ground = 280;
  const ballRadius = 20;

  // Game Loop 
  useFrameCallback((frameInfo)=> {
    "worklet";

    const dt = Math.min(
      (frameInfo.timeSinceFirstFrame ?? 0) / 1000,
      0.032
    );

    //Apply gravity
    velocityY.value += gravity * dt;

    //Update ball position
    ballY.value += velocityY.value * dt;

    //Stop the ball at the ground
    if (ballY.value + ballRadius >= ground){
      ballY.value = ground - ballRadius;
      velocityY.value = 0;
    }
  });

  // Jump when screen is tapped
  function jump() {
    velocityY.value = -450;
  }

  return (
    <Pressable onPress={jump} style={styles.container}>
      <Canvas style={{ width: 300, height: 300}}>
        <Circle 
        cx={150}
        cy={ballY}
        r={ballRadius}
        color="#ffcc00"
        />
      </Canvas>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 300,
    height: 300,
  },
});