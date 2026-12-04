import { getImageProps } from "next/image"
import { cn } from "@/lib/utils"

type SceneFile = { src: string; width: number; height: number }
type Scene = { wide: SceneFile; tall?: SceneFile }

// The painted night scenes (the mascot with woodland characters, no people). Each is drawn for the dark palette, so
// whatever sits on one is wrapped in `.dark` whatever the page theme.
export const SCENES = {
  campfire: {
    wide: { src: "/scenes/campfire-wide.jpg", width: 2752, height: 1536 },
    tall: { src: "/scenes/campfire-tall.jpg", width: 1536, height: 2752 },
  },
  shelter: {
    wide: { src: "/scenes/shelter-wide.jpg", width: 2752, height: 1536 },
  },
} satisfies Record<string, Scene>

// One decorative image filling its parent. With a tall version, screens taller than they are wide get that one
// instead (art direction through <picture>, so each screen downloads only its own file).
export function SceneImage({
  scene,
  sizes = "100vw",
  className,
}: {
  scene: Scene
  sizes?: string
  className?: string
}) {
  const common = {
    alt: "",
    sizes,
    loading: "eager",
    fetchPriority: "high",
  } as const
  const { props: wide } = getImageProps({ ...common, ...scene.wide })
  const tall = scene.tall
    ? getImageProps({ ...common, ...scene.tall }).props
    : null

  return (
    <picture>
      {tall && (
        <source
          media="(max-aspect-ratio: 1/1)"
          srcSet={tall.srcSet}
          sizes={tall.sizes}
          width={tall.width}
          height={tall.height}
        />
      )}
      <img
        {...wide}
        alt=""
        className={cn("size-full object-cover", className)}
      />
    </picture>
  )
}
