import preview from "../preview";
import {useThemeTokens} from "./useThemeTokens";

const MAX_CHANNEL = 255;

// Der Browser rechnet jede Schreibweise in Rot, Grün, Blau und Deckkraft um, null heißt: keine Farbe
function toHex(value: string): string | null {
  if (!CSS.supports("color", value)) {
    return null;
  }
  const context = document.createElement("canvas").getContext("2d")!;
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
  const hex = `#${[red, green, blue].map(channel => channel.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
  return alpha === MAX_CHANNEL ? hex : `${hex} ${Math.round(alpha / MAX_CHANNEL * 100)} %`;
}

function ColorList() {
  const colors = useThemeTokens().flatMap(token => {
    const hex = toHex(token.value);
    return hex ? [{name: token.name, hex}] : [];
  });

  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {colors.map(color =>
        <li key={color.name} className="overflow-hidden rounded-xl border bg-card">
          <div className="h-16 border-b" style={{backgroundColor: `var(${color.name})`}}/>
          <div className="p-3">
            <p className="text-sm font-medium">{color.name.replace("--", "")}</p>
            <p className="text-xs text-muted-foreground">{color.hex}</p>
          </div>
        </li>
      )}
    </ul>
  )
}

const meta = preview.meta({
  title: "Design System/Colors",
  component: ColorList,
  tags: ["!autodocs"],
  parameters: {controls: {disable: true}},
});

export const Colors = meta.story();
