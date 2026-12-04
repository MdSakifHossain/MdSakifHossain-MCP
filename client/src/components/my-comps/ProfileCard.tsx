// @ts-nocheck
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { IconBrandGoogleDrive, IconCloudComputing } from "@tabler/icons-react"
import Tilt from "react-parallax-tilt"
import { Button } from "../ui/button"
import BkashButton from "./BkashButton"

const ProfileCard = ({ config }) => {
  return (
    <Tilt reset={true} scale={0.98} transitionSpeed={600}>
      <Card className="retro-shadow w-full border-3 shadow-lg select-none sm:w-sm">
        <CardHeader>
          <img src="/my-avatar.svg" alt="avatar" className="mx-auto w-[75%]" />
        </CardHeader>

        <CardContent className="flex flex-col gap-1.5">
          <h1 className="text-center text-2xl tracking-wide">
            {config?.title}
          </h1>
          <p className="text-center text-muted-foreground">
            {config?.description}
          </p>
        </CardContent>

        <CardFooter className="flex flex-col items-center justify-center gap-8">
          <div className="flex w-full items-center justify-center gap-6">
            {config?.socials?.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                className="retro-shadow-sm rounded-xl border border-foreground p-1.5 dark:border-muted-foreground"
              >
                {item.icon}
              </a>
            ))}
          </div>

          <div className="flex w-full flex-col items-center justify-center gap-4">
            <BkashButton />

            <div className="grid w-full grid-cols-2 gap-4">
              <a href={config?.sharedBucketLink} target="_blank">
                <Button className={"w-full"} variant={"outline"}>
                  <IconBrandGoogleDrive /> Shared Bucket
                </Button>
              </a>
              <a href={config?.umbrellaCloudLink} target="_blank">
                <Button className={"w-full"} variant={"outline"}>
                  <IconCloudComputing /> Umbrella Cloud
                </Button>
              </a>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Tilt>
  )
}

export default ProfileCard
