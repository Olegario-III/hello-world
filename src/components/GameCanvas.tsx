import { Canvas, Circle } from "@shopify/react-native-skia";

export default function GameCanvas() {
    return (
        <Canvas style={{width: 300, height: 300}}>
            <Circle 
            cx={150}
            cy={50}
            r={60}
            color="red"
            />
        </Canvas>
    );
}