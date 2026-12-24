import TTButton from "../../primitives/TTButton.tsx";
import { Link } from "@tanstack/react-router";
import { useAuth } from "../../../hooks/useAuth.ts";

export default function IndexNew() {
  const { signOut } = useAuth();

  return (
    <div className="column w-full gap-8">
      <h1 className="w-full text-center">Welcome to Tune Tourney!</h1>

      <div className="column w-full gap-2">
        <p className="w-full text-lg text-center">
          You're not in any tourneys yet. Let's fix that!
        </p>
        <p className="w-full text-center">
          To enter a tourney, simply open a link shared to you by a tourney
          organizer. Or create a tourney of your own and invite your friends!
        </p>
      </div>

      <div className="row w-full gap-2 justify-evenly items-center">
        <Link to="/tourney/$tourneyId" params={{ tourneyId: "new" }} from="/">
          <TTButton>NEW TOURNEY</TTButton>
        </Link>

        <TTButton buttonType="secondary" onClick={() => void signOut()}>
          LOG OUT
        </TTButton>
      </div>

      <div className="column w-full gap-8">
        <div className="column w-full gap-2">
          <h3>What is a Tourney?</h3>

          <p>
            Here, a <strong>tourney</strong> is a competition to assert
            musical-taste dominance! A tourney joins participants and contains a
            number of <strong>rounds</strong>. For each round, all participants
            submit their choice of music, give everyone else's submission a
            score, and then see the results.
          </p>

          <p>
            During a round, you won't know who submitted what music until the
            end, so votes will be based fully on the music. The theme for each
            round can be whatever you want!
          </p>
        </div>

        <div className="column w-full gap-2">
          <h3>Music? From Where?</h3>

          <p>
            At Tune Tourney, we want to make everyone's options available, so
            the two biggest and most common platforms are supported:{" "}
            <strong>YouTube</strong> and <strong>Spotify</strong>!
          </p>

          <p>
            To submit music, simply copy and paste the URL for your video or
            spotify track. Any recognized format will work, even YouTube Shorts!
            And don't worry about removing those pesky tracking IDs from the
            URL; Tune Tourney only uses the video or track ID and generates its
            own clean URL.
          </p>
        </div>
      </div>
    </div>
  );
}
