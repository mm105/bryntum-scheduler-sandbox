import { BryntumScheduler } from "@bryntum/scheduler-react";
import { useRef } from "react";
import { events, resources } from "./data";
import { Tooltip } from "@bryntum/scheduler";
import "@bryntum/scheduler/scheduler.stockholm.css";
import { MyCustomTooltip } from "./MyCustomTooltip";
import { MyCustomEvent } from "./MyCustomEvent";

const tooltip = new Tooltip({
  html: <MyCustomTooltip />,
  // newInstance: true
});

function App() {
  const schedulerRef = useRef<BryntumScheduler>(null);

  const handleEventSelectionChange = (id: string) => {
    console.log("checkbox checked", id);
  };

  return (
    <div className="scheduler">
      <BryntumScheduler
        ref={schedulerRef}
        nonWorkingTimeFeature
        resources={resources}
        events={events}
        startDate={new Date(2025, 0, 1, 6)}
        endDate={new Date(2025, 0, 1, 20)}
        viewPreset="hourAndDay"
        weekStartDay={1}
        allowCreate={false}
        eventTooltipFeature={{
          // template: MyCustomTooltip,
          showOnClick: false,
          showOnHover: false,
          // onBeforeShow: (e: any) => {
          //   console.log(e);
          // },
        }}
        eventRenderer={({ eventRecord, assignmentRecord }) => {
          console.log(assignmentRecord.id);
          return (
            <MyCustomEvent
              eventRecord={eventRecord}
              key={assignmentRecord?.id}
              onEventSelectionChange={handleEventSelectionChange}
            />
          );
        }}
        listeners={{
          eventClick: (ev: any) => {
            console.log("on event click");

            if (ev.domEvent.target.type !== "checkbox") {
              tooltip.showBy(ev.eventElement);
            }
          },
        }}
      />
    </div>
  );
}

export default App;
