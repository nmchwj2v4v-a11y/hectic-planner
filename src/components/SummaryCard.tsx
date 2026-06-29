type SummaryCardProps = {
  title: string;
  value: number;
  positive?: boolean;
  negative?: boolean;
};

function SummaryCard({
  title,
  value,
  positive,
  negative,
}: SummaryCardProps) {
  return (
    <div
      style={{
        padding: "16px",
        borderRadius: "18px",
        backgroundColor: positive
          ? "#EEF7F0"
          : negative
          ? "#FFF1F2"
          : "#FFFFFF",
        border: positive
          ? "1px solid #B7D7BD"
          : negative
          ? "1px solid #F4A6B7"
          : "1px solid #F0DBE2",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#6B7280",
          fontSize: "13px",
        }}
      >
        {title}
      </p>

      <h2
        style={{
          marginTop: "6px",
          color: positive
            ? "#52796F"
            : negative
            ? "#BE123C"
            : "#374151",
        }}
      >
        {value}
      </h2>
    </div>
  );
}

export default SummaryCard;