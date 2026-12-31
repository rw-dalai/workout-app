import preview from "../preview";
import {useThemeTokens} from "./useThemeTokens";
import {cn} from "@/lib/utils";

const PX_PER_REM = 16;

// Jede Zeile ist ein Textstil des Designs: die Klassen zum Kopieren und die Variable, aus der die Größe kommt
const textStyles = [
  {name: "Zahl in der StatCard", token: "--text-4xl", className: "text-4xl font-bold"},
  {name: "Titel einer Seite", token: "--text-2xl", className: "text-2xl font-bold tracking-tight"},
  {name: "Name einer Person", token: "--text-xl", className: "text-xl font-bold tracking-tight"},
  {name: "Titel im Kopf", token: "--text-base", className: "text-base font-bold tracking-tight"},
  {name: "Titel einer Zeile", token: "--text-base", className: "text-base font-medium"},
  {name: "Text", token: "--text-base", className: "text-base font-normal"},
  {name: "Button im Formular", token: "--text-sm", className: "text-sm font-semibold"},
  {name: "Label", token: "--text-sm", className: "text-sm font-medium"},
  {name: "Hinweis", token: "--text-sm", className: "text-sm font-normal"},
  {name: "Titel einer Card", token: "--text-xs", className: "text-xs font-semibold tracking-wider uppercase"},
  {name: "Badge", token: "--text-xs", className: "text-xs font-medium"},
];

function toPixel(value: string): string {
  return value.endsWith("rem") ? `${Number.parseFloat(value) * PX_PER_REM} px` : value;
}

function TextStyleList() {
  const tokens = useThemeTokens(textStyles.map(style => style.token));

  return (
    <ul className="flex max-w-3xl flex-col">
      {textStyles.map((style, index) =>
        <li key={style.name} className="flex flex-col gap-1 border-b py-4">
          <p className={cn(style.className)}>{style.name}</p>
          <p className="text-xs text-muted-foreground">
            {style.className} · {style.token.replace("--", "")} {toPixel(tokens[index]?.value ?? "")}
          </p>
        </li>
      )}
    </ul>
  )
}

const meta = preview.meta({
  title: "Design System/Typography",
  component: TextStyleList,
  tags: ["!autodocs"],
  parameters: {controls: {disable: true}},
});

export const Typography = meta.story();
