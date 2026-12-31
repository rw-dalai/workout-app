import type {ReactNode} from "react";
import preview from "../preview";
import {useThemeTokens} from "./useThemeTokens";

const PX_PER_REM = 16;

// Die Stufen, die das Design verwendet, jede ist ein Vielfaches der Variable --spacing
const spacingSteps = [
  {step: 0.5, use: "Haarabstand im Badge"},
  {step: 1, use: "zwischen Einträgen der Navigation"},
  {step: 1.5, use: "zwischen Label und Eingabefeld"},
  {step: 2, use: "zwischen Zeilen einer Liste"},
  {step: 3, use: "zwischen Feldern eines Formulars"},
  {step: 4, use: "zwischen Cards, innen in der Card am Handy"},
  {step: 5, use: "innen in der Card am Desktop"},
  {step: 6, use: "Rand der Seite am Desktop"},
  {step: 24, use: "freier Platz unter dem Inhalt, wo die BottomNav liegt"},
];

const radiusSteps = [
  {name: "rounded-md", factor: 0.8, use: "kleine Buttons, Eintrag im Menü"},
  {name: "rounded-lg", factor: 1, use: "Button, Eingabefeld, Auswahl, Navigation"},
  {name: "rounded-xl", factor: 1.4, use: "Zeile einer Liste, Dialog"},
  {name: "rounded-2xl", factor: 1.8, use: "Card"},
  {name: "rounded-4xl", factor: 2.6, use: "Badge"},
];

function Block({title, children}: {title: string, children: ReactNode}) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>
      <ul className="flex flex-col gap-3">{children}</ul>
    </section>
  )
}

function Scale() {
  const [spacing, radius] = useThemeTokens(["--spacing", "--radius"]).map(token => Number.parseFloat(token.value) * PX_PER_REM);

  return (
    <div className="flex max-w-3xl flex-col gap-10">
      <Block title="Spacing">
        {spacingSteps.map(({step, use}) =>
          <li key={step} className="flex items-center gap-4">
            <span className="w-28 shrink-0 text-sm font-medium">gap-{step} · {step * spacing} px</span>
            <span className="h-4 shrink-0 rounded-sm bg-primary" style={{width: `calc(var(--spacing) * ${step})`}}/>
            <span className="text-sm text-muted-foreground">{use}</span>
          </li>
        )}
      </Block>

      <Block title="Radius">
        {radiusSteps.map(({name, factor, use}) =>
          <li key={name} className="flex items-center gap-4">
            <span className="size-14 shrink-0 border-2 border-primary bg-primary-subtle" style={{borderRadius: `calc(var(--radius) * ${factor})`}}/>
            <span className="w-40 shrink-0 text-sm font-medium">{name} · {Math.round(factor * radius)} px</span>
            <span className="text-sm text-muted-foreground">{use}</span>
          </li>
        )}
      </Block>
    </div>
  )
}

const meta = preview.meta({
  title: "Design System/Spacing and Radius",
  component: Scale,
  tags: ["!autodocs"],
  parameters: {controls: {disable: true}},
});

export const SpacingAndRadius = meta.story({name: "Spacing and Radius"});
