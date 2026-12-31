import { Canvas, Circle, Rect } from "@shopify/react-native-skia";
import { Button, Pressable, StyleSheet, useWindowDimensions, View } from "react-native";

import {
  useFrameCallback,
  useSharedValue,
} from "react-native-reanimated";

export default function GameCanvas() {

  //Get screen dimentions
  const { width, height } = useWindowDimensions();

  // Ball position
  const ballY = useSharedValue(80);

  // Ball velocity
  const velocityY = useSharedValue(80);

  // Game physics
  const gravity = 1500;

  // Ground position
  const ground = height - 40;
  const ballRadius = 20;

  // Game over variable
  const gameOver = useSharedValue(false);

  //Obstacle position
  const obstacleX = useSharedValue(width);

  //Monster position
  const monsterX = useSharedValue(width);
  const monsterY = useSharedValue(height * 0.5);

  //Monster vertical direction
  const monsterDirection = useSharedValue(1);

  //Monster settings
  const monsterRadius = 25;
  const monsterSpeed = 160;
  const monsterVerticalSpeed = 100;

  //Vertical Movement limits
  const monsterMinY = height * 0.25;
  const monsterMaxY = height * 0.65;

  //Attack state
  const isAttacking = useSharedValue(false);

  //Ball horizontal position
  const ballX = useSharedValue(width / 2);

  const attackElapsed = useSharedValue(0);

  //Attack timing
  const forwardDuration = 0.18;
  const holdDuration = 0.08;
  const returnDuration = 0.25;
  const returnHoldDuration = 0.12;

  const attackDistance = 120;
  const attackDuration =
    forwardDuration +
    holdDuration +
    returnDuration +
    returnHoldDuration;

  // Game Loop 
  useFrameCallback((frameInfo) => {
    "worklet";

    if (gameOver.value) {
      return;
    }

    const dt = Math.min(
      (frameInfo.timeSincePreviousFrame ?? 0) / 1000,
      0.032
    );

    //Apply gravity
    velocityY.value += gravity * dt;

    //Update ball position
    ballY.value += velocityY.value * dt;

    //Move obstacle to the left
    obstacleX.value -= 20 * dt;

    //Reset obstacle when it leaves the screen
    if (obstacleX.value < -50) {
      obstacleX.value = width;
    }

    //Stop the ball at the ground
    if (ballY.value + ballRadius >= ground) {
      ballY.value = ground - ballRadius;
      velocityY.value = 0;
    }

    //Move monster horizontally
    monsterX.value -= monsterSpeed * dt;

    //Move monster vertically
    monsterY.value +=
      monsterDirection.value * monsterVerticalSpeed * dt;

    //Reverse direction at vertical limits
    if (monsterY.value >= monsterMaxY) {
      monsterY.value = monsterMaxY;
      monsterDirection.value = -1;
    }

    if (monsterY.value <= monsterMinY) {
      monsterY.value = monsterMinY;
      monsterDirection.value = 1;
    }

    //Reset monster  when it leaves the screen
    if (monsterX.value < -monsterRadius * 2) {
      monsterX.value = width + 100;
      monsterY.value = monsterMinY +
        Math.random() * (monsterMaxY - monsterMinY);

      monsterDirection.value = 1;
    }

    //Check the monster collision
    const dx = width / 2 - monsterX.value;
    const dy = ballY.value - monsterY.value;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < ballRadius + monsterRadius) {
      gameOver.value = true;
    }

    //Check horizontal collision
    const hitHorizontal =
      width / 2 + ballRadius > obstacleX.value &&
      width / 2 - ballRadius < obstacleX.value + 50;

    //Check vertical collision
    const hitTop =
      ballY.value - ballRadius < height * 0.3;

    const hitBottom =
      ballY.value + ballRadius > height * 0.65;

    // Game over
    if (hitHorizontal && (hitTop || hitBottom)) {
      gameOver.value = true;
    }

    // Handle attack animation
    if (isAttacking.value) {
      attackElapsed.value += dt;

      const forwardEnd = forwardDuration;
      const holdEnd = forwardEnd + holdDuration;
      const returnEnd = holdEnd + returnDuration;

      if (attackElapsed.value < forwardEnd) {
        // Move forward
        const progress = attackElapsed.value / forwardDuration;

        ballX.value =
          width / 2 + attackDistance * progress;

      } else if (attackElapsed.value < holdEnd) {
        // Pause at attack position
        ballX.value = width / 2 + attackDistance;

      } else if (attackElapsed.value < returnEnd) {
        // Return along the same straight line
        const progress =
          (attackElapsed.value - holdEnd) / returnDuration;

        ballX.value =
          width / 2 + attackDistance * (1 - progress);

      } else if (attackElapsed.value < attackDuration) {
        // Pause at original position
        ballX.value = width / 2;

      } else {
        // Finish attack
        ballX.value = width / 2;
        attackElapsed.value = 0;
        isAttacking.value = false;
      }

      return;
    }

  });

  // Jump when screen is tapped
  function jump() {
    if (gameOver.value) return;
    velocityY.value = -450;
  }

  //Attack function
  function attack() {
    if (isAttacking.value || gameOver.value) return;

    isAttacking.value = true;
    attackElapsed.value = 0;
  }

  return (
    <View style={styles.container}>
      <Pressable onPress={jump} style={styles.gameArea}>
        <Canvas style={styles.canvas}>
          <Circle
            cx={ballX}
            cy={ballY}
            r={ballRadius}
            color="#ffcc00"
          />
          <Rect
            x={obstacleX}
            y={0}
            width={50}
            height={height * 0.3}
            color="#22c55e"
          />
          <Rect
            x={obstacleX}
            y={height * 0.65}
            width={50}
            height={height * 0.35}
            color="#22c55e"
          />
          <Circle
            cx={monsterX}
            cy={monsterY}
            r={monsterRadius}
            color="#a855f7"
          />
        </Canvas>
      </Pressable>
      <Button title="Attack" onPress={attack} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gameArea: {
    flex: 1,
  },
  canvas: {
    flex: 1,
  },
});