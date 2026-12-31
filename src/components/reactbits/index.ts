// React Bits components — from https://github.com/DavidHDev/react-bits (MIT License).
// Adapted for this project: imports mapped to framer-motion / lucide-react,
// StaggeredMenu restructured as a header menu button with fixed overlay panel.
//
// The upstream components ship as untyped .jsx with defaulted props; TS
// infers those defaults as required. Cast each export to a loose component
// type here so callers can pass the documented (optional) props freely.
import type { ComponentType } from 'react'

import AuroraRaw from './Backgrounds/Aurora/Aurora'
import BalatroRaw from './Backgrounds/Balatro/Balatro'
import WavesRaw from './Backgrounds/Waves/Waves'
import DotGridRaw from './Backgrounds/DotGrid/DotGrid'
import SplitTextRaw from './TextAnimations/SplitText/SplitText'
import ShinyTextRaw from './TextAnimations/ShinyText/ShinyText'
import GradientTextRaw from './TextAnimations/GradientText/GradientText'
import CountUpRaw from './TextAnimations/CountUp/CountUp'
import RotatingTextRaw from './TextAnimations/RotatingText/RotatingText'
import TrueFocusRaw from './TextAnimations/TrueFocus/TrueFocus'
import DecryptedTextRaw from './TextAnimations/DecryptedText/DecryptedText'
import ScrollVelocityRaw from './TextAnimations/ScrollVelocity/ScrollVelocity'
import StaggeredMenuRaw from './Components/StaggeredMenu/StaggeredMenu'
import FlowingMenuRaw from './Components/FlowingMenu/FlowingMenu'
import SpotlightCardRaw from './Components/SpotlightCard/SpotlightCard'
import CounterRaw from './Components/Counter/Counter'
import TiltedCardRaw from './Components/TiltedCard/TiltedCard'
import StarBorderRaw from './Animations/StarBorder/StarBorder'
import MagnetRaw from './Animations/Magnet/Magnet'
import ClickSparkRaw from './Animations/ClickSpark/ClickSpark'
import NoiseRaw from './Animations/Noise/Noise'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyComponent = ComponentType<Record<string, any>>

export const Aurora: AnyComponent = AuroraRaw as AnyComponent
export const Balatro: AnyComponent = BalatroRaw as AnyComponent
export const Waves: AnyComponent = WavesRaw as AnyComponent
export const DotGrid: AnyComponent = DotGridRaw as AnyComponent
export const SplitText: AnyComponent = SplitTextRaw as AnyComponent
export const ShinyText: AnyComponent = ShinyTextRaw as AnyComponent
export const GradientText: AnyComponent = GradientTextRaw as AnyComponent
export const CountUp: AnyComponent = CountUpRaw as AnyComponent
export const RotatingText: AnyComponent = RotatingTextRaw as AnyComponent
export const TrueFocus: AnyComponent = TrueFocusRaw as AnyComponent
export const DecryptedText: AnyComponent = DecryptedTextRaw as AnyComponent
export const ScrollVelocity: AnyComponent = ScrollVelocityRaw as AnyComponent
export const StaggeredMenu: AnyComponent = StaggeredMenuRaw as AnyComponent
export const FlowingMenu: AnyComponent = FlowingMenuRaw as AnyComponent
export const SpotlightCard: AnyComponent = SpotlightCardRaw as AnyComponent
export const Counter: AnyComponent = CounterRaw as AnyComponent
export const TiltedCard: AnyComponent = TiltedCardRaw as AnyComponent
export const StarBorder: AnyComponent = StarBorderRaw as AnyComponent
export const Magnet: AnyComponent = MagnetRaw as AnyComponent
export const ClickSpark: AnyComponent = ClickSparkRaw as AnyComponent
export const Noise: AnyComponent = NoiseRaw as AnyComponent

// Some of the React Bits components render their props onto the DOM
// (RotatingText forwards unknown props to its motion.span); every prop we
// pass in this codebase is a known component prop.
export type { AnyComponent as ReactBitsComponent }
