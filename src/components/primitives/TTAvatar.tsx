import React from "react";
import type { User } from "../../models/types/tables.ts";
import { cn } from "../../utils/styleUtils.ts";

const initialsRegex = new RegExp(
  /(?<=^|[ _-])[A-Za-z0-9]|[A-Z](?=[a-z0-9_ -])/,
  "gm",
);

interface PropsUser extends React.HTMLAttributes<HTMLDivElement> {
  user?: User | null;
}
interface PropsManual extends React.HTMLAttributes<HTMLDivElement> {
  name?: string | null;
  imageUrl?: string | null;
}

export default function TTAvatar({
  className,
  ...props
}: PropsUser | PropsManual) {
  const [imgFailed, setImgFailed] = React.useState<boolean>(false);

  const imageUrl = React.useMemo(() => {
    if (Object.hasOwn(props, "user")) {
      const userAvatar = (props as PropsUser)?.user?.avatar;
      if (userAvatar) {
        return userAvatar;
      }
    }
    return (props as PropsManual)?.imageUrl ?? null;
  }, [props]);

  const initials = React.useMemo(() => {
    let name: string | null | undefined;
    if (Object.hasOwn(props, "user")) {
      name = (props as PropsUser)?.user?.name;
    }
    name ??= (props as PropsManual)?.name;
    if (name && name.trim().length > 0) {
      const firstLetters = name.match(initialsRegex);
      if (Array.isArray(firstLetters) && firstLetters.length > 0) {
        let letterList = firstLetters[0];
        if (firstLetters.length > 1) {
          letterList += [...firstLetters].pop();
        }
        if (letterList) {
          return letterList;
        }
      }
    }
    return "-";
  }, [props]);

  const divProps = React.useMemo(() => {
    const newProps = { ...props };
    if (Object.hasOwn(newProps, "user")) {
      delete (newProps as PropsUser).user;
    }
    if (Object.hasOwn(newProps, "name")) {
      delete (newProps as PropsManual).name;
    }
    if (Object.hasOwn(newProps, "imageUrl")) {
      delete (newProps as PropsManual).imageUrl;
    }
    return newProps;
  }, [props]);

  return (
    <div
      className={cn(
        "row w-8 h-8 justify-center items-center shrink-0 grow-0 rounded-full border border-gray-500 bg-white text-base overflow-hidden",
        className,
      )}
      {...divProps}
    >
      {!!imageUrl && !imgFailed && (
        <img
          src={imageUrl}
          alt="user avatar"
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          onError={() => setImgFailed(true)}
        />
      )}

      {(!imageUrl || imgFailed) && (
        <div
          className="row grow-0 shrink-0 justify-center items-center bg-primary-600"
          style={{ width: "calc(100% + 4px)", height: "calc(100% + 4px)" }}
        >
          <p
            className="w-max text-center font-semibold text-white"
            style={{ fontSize: "inherit" }}
          >
            {initials}
          </p>
        </div>
      )}
    </div>
  );
}
