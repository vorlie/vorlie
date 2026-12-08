import { Activity, PresenceData } from "../../../types/lanyard";
import ActivityCard from "./ActivityCard";

interface LanyardPresenceProps {
  presence: PresenceData;
}

export default function LanyardPresence({ presence }: LanyardPresenceProps) {
  const { activities, discord_status } = presence;

  if (activities.length > 0) {
    return (
      <div className="lanyard">
        <div className="lanyard__activities">
          {activities.map((activity: Activity) => (
            <ActivityCard
              key={`${activity.application_id ?? activity.name}-${activity.id}`}
              activity={activity}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="lanyard__empty">
      <span>
        {discord_status === "offline"
          ? "Offline · Away from keyboard."
          : "Online · Nothing currently active."}
      </span>
    </div>
  );
}
