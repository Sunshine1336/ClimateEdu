export interface Myth {
  id: string;
  myth: string;
  source: string; // Who usually says this?
  explanation: {
    basic: string;
    intermediate: string;
    advanced: string;
  };
}

export const myths: Myth[] = [
  {
    id: '1',
    myth: "Climate change is just caused by the Sun.",
    source: "Common Skeptic Argument",
    explanation: {
      basic: "It can't be the sun. In the last 35 years of global warming, the sun has actually shown a slight cooling trend. Sun and climate are going in opposite directions.",
      intermediate: "Over the last 35 years, the sun has shown a slight cooling trend. However, global temperatures have continued to rise. If the sun were causing global warming, we would see warming in all layers of the atmosphere. Instead, we see cooling in the upper atmosphere (stratosphere) and warming at the surface, which is the fingerprint of greenhouse gases trapping heat.",
      advanced: "Solar irradiance has been measured by satellites since 1978. These measurements show that the sun's energy output has not increased during the period of rapid global warming. Furthermore, the vertical structure of atmospheric temperature changes (stratospheric cooling and tropospheric warming) is consistent with anthropogenic forcing (GHGs) and inconsistent with solar forcing, which would produce warming throughout the entire atmosphere."
    }
  },
  {
    id: '2',
    myth: "There is no scientific consensus.",
    source: "Political Talking Point",
    explanation: {
      basic: "Actually, 97-99% of climate scientists agree. The science is settled: humans are causing global warming. It's as certain as the link between smoking and lung cancer.",
      intermediate: "Multiple studies have analyzed the peer-reviewed scientific literature. They found that among papers expressing a position on global warming, over 97% endorse the consensus view that humans are the cause. The more expertise the scientist has, the higher the consensus approaches 100%.",
      advanced: "Surveys of the peer-reviewed scientific literature and the opinions of experts consistently show a 97–98% consensus that humans are causing global warming. In addition, most of the leading scientific organizations worldwide have issued public statements endorsing this position. The handful of papers that dissent have been found to contain fatal errors in their assumptions or methodology."
    }
  },
  {
    id: '3',
    myth: "CO2 lags temperature.",
    source: "Historical Ice Core Data Misinterpretation",
    explanation: {
      basic: "In the past, CO2 didn't start the warming, but it amplified it. Today, humans are pumping CO2 first, so now it is the trigger.",
      intermediate: "It is true that in ancient ice age cycles, temperature rose first, and CO2 followed. However, that CO2 then caused *more* warming. It's a feedback loop. Today is different because we are manually adding the CO2, forcing the temperature to rise immediately.",
      advanced: "The lag between temperature and CO2 in paleoclimate records is explained by the ocean's response to orbital forcing (Milankovitch cycles). As the ocean warms, its solubility decreases, releasing CO2 (Henry's Law). This released CO2 then acts as a greenhouse gas, amplifying the initial warming. This positive feedback loop is well-understood and does not contradict the physics of the greenhouse effect."
    }
  }
];