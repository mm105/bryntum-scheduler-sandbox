export const MyCustomEvent = (props: any) => {
  const { eventRecord, onEventSelectionChange } = props;

  console.log(eventRecord.name);
  return (
    <>
      <label htmlFor={eventRecord.id}>{eventRecord.name}</label>
      <input
        type="checkbox"
        id={eventRecord.id}
        name={eventRecord.id}
        value={eventRecord.id}
        onChange={() => onEventSelectionChange(eventRecord.id)}
      />
    </>
  );
};
