import {
  Activity,
  BrainCircuit,
  Database,
  Eye,
  Network,
  ShieldCheck,
} from "lucide-react";

const pipeline = [
  {
    number: "01",
    title: "Network Traffic",
    description: "Network traffic is captured and transformed into flow-level data.",
    icon: Network,
  },
  {
    number: "02",
    title: "Preprocessing",
    description: "Traffic features are cleaned, prepared and normalized.",
    icon: Database,
  },
  {
    number: "03",
    title: "Autoencoder",
    description: "The model learns the representation of normal network behaviour.",
    icon: BrainCircuit,
  },
  {
    number: "04",
    title: "Anomaly Score",
    description: "Reconstruction error is calculated for incoming traffic.",
    icon: Activity,
  },
  {
    number: "05",
    title: "Explainability",
    description: "SHAP is used to help interpret important contributing features.",
    icon: Eye,
  },
  {
    number: "06",
    title: "Security Alert",
    description: "Suspicious traffic can be highlighted for security analysis.",
    icon: ShieldCheck,
  },
];

const metrics = [
  {
    value: "0.91",
    label: "AUC-ROC",
  },
  {
    value: "0.88",
    label: "Precision",
  },
  {
    value: "0.86",
    label: "Recall",
  },
  {
    value: "0.86",
    label: "F1 Score",
  },
];

export default function Research() {
  return (
    <section
      id="research"
      className="border-t border-white/[0.07] bg-[#080d0b] px-6 py-28 lg:px-8 lg:py-36"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}

        <div className="flex items-end justify-between gap-8">

          <div>

            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#b9ff6a]">
              05 / Research
            </p>

            <h2 className="mt-6 max-w-5xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Security research meets
              <span className="text-gray-600">
                {" "}
                Explainable AI.
              </span>
            </h2>

          </div>

          <span className="hidden font-mono text-xs text-gray-700 md:block">
            / AUTOIDS-XAI
          </span>

        </div>

        {/* MAIN RESEARCH CARD */}

        <div className="mt-20 border border-white/[0.08]">

          {/* TOP */}

          <div className="grid lg:grid-cols-[1fr_300px]">

            <div className="p-7 sm:p-10 lg:p-12">

              <div className="flex items-start gap-5">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#b9ff6a]/25 text-[#b9ff6a]">

                  <BrainCircuit
                    size={25}
                    strokeWidth={1.3}
                  />

                </div>

                <div>

                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#b9ff6a]">
                    Cybersecurity · Machine Learning
                  </p>

                  <h3 className="mt-3 max-w-3xl text-2xl font-bold leading-tight sm:text-3xl">
                    Autoencoder-Based Zero-Day Intrusion Detection
                    with Explainable AI on Network Traffic
                  </h3>

                </div>

              </div>

              <p className="mt-9 max-w-4xl text-sm leading-8 text-gray-500">
                This research explores an anomaly-based intrusion
                detection approach using an Autoencoder model to
                learn patterns of normal network traffic and identify
                potentially abnormal behaviour through reconstruction
                error analysis.
              </p>

              <p className="mt-6 max-w-4xl text-sm leading-8 text-gray-600">
                Explainability is incorporated using SHAP to provide
                insight into the features contributing to detected
                anomalies. The approach is designed as a foundation
                for a practical security monitoring workflow rather
                than relying only on predefined attack signatures.
              </p>

            </div>

            {/* RESEARCH INFO */}

            <div className="border-t border-white/[0.08] bg-[#050908] lg:border-l lg:border-t-0">

              <div className="border-b border-white/[0.08] p-7">

                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-700">
                  Dataset
                </p>

                <p className="mt-3 text-sm font-semibold">
                  NSL-KDD
                </p>

              </div>

              <div className="border-b border-white/[0.08] p-7">

                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-700">
                  Model
                </p>

                <p className="mt-3 text-sm font-semibold">
                  TensorFlow / Keras Autoencoder
                </p>

              </div>

              <div className="border-b border-white/[0.08] p-7">

                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-700">
                  Explainability
                </p>

                <p className="mt-3 text-sm font-semibold">
                  SHAP
                </p>

              </div>

              <div className="p-7">

                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-700">
                  Research Area
                </p>

                <p className="mt-3 text-sm font-semibold">
                  Network Anomaly Detection
                </p>

              </div>

            </div>

          </div>

          {/* METRICS */}

          <div className="border-t border-white/[0.08]">

            <div className="grid grid-cols-2 md:grid-cols-4">

              {metrics.map((metric) => (

                <div
                  key={metric.label}
                  className="border-r border-b border-white/[0.08] p-7 last:border-r-0 md:border-b-0"
                >

                  <p className="text-3xl font-bold text-[#b9ff6a]">
                    {metric.value}
                  </p>

                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.2em] text-gray-600">
                    {metric.label}
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* PIPELINE */}

        <div className="mt-16">

          <div className="flex items-center justify-between">

            <div>

              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#b9ff6a]">
                Detection Pipeline
              </p>

              <h3 className="mt-3 text-2xl font-bold">
                From traffic to explainable alert
              </h3>

            </div>

          </div>

          <div className="mt-10 grid gap-px bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">

            {pipeline.map((item) => {

              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group bg-[#080d0b] p-7 transition hover:bg-[#0d1612]"
                >

                  <div className="flex items-center justify-between">

                    <span className="font-mono text-[9px] text-gray-700">
                      {item.number}
                    </span>

                    <Icon
                      size={20}
                      strokeWidth={1.4}
                      className="text-[#b9ff6a]"
                    />

                  </div>

                  <h4 className="mt-10 text-base font-semibold">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-xs leading-6 text-gray-600">
                    {item.description}
                  </p>

                </div>
              );

            })}

          </div>

        </div>

        {/* ARCHITECTURE */}

        <div className="mt-16 border border-white/[0.08] bg-[#050908] p-7 sm:p-10">

          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gray-700">
            Proposed Architecture
          </p>

          <div className="mt-8 overflow-x-auto">

            <div className="flex min-w-[900px] items-center gap-3">

              {[
                "Internet",
                "Router",
                "Firewall",
                "Traffic Capture",
                "Flow Features",
                "Preprocessing",
                "Autoencoder",
                "Adaptive Threshold",
                "SHAP",
                "Kibana",
                "Security Analyst",
              ].map((item, index, array) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >

                  <div
                    className={`whitespace-nowrap border px-3 py-3 font-mono text-[8px] uppercase tracking-wider ${
                      item === "Autoencoder" ||
                      item === "SHAP"
                        ? "border-[#b9ff6a]/40 bg-[#b9ff6a]/5 text-[#b9ff6a]"
                        : "border-white/[0.08] text-gray-600"
                    }`}
                  >
                    {item}
                  </div>

                  {index < array.length - 1 && (
                    <span className="text-[#b9ff6a]/40">
                      →
                    </span>
                  )}

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* NOTE */}

        <div className="mt-8 border-l border-[#b9ff6a]/30 pl-5">

          <p className="text-xs leading-6 text-gray-600">
            The research demonstrates an anomaly-based detection
            approach and should not be interpreted as guaranteeing
            detection of every zero-day attack. Threshold selection,
            feature quality and real-world traffic conditions can
            affect detection performance.
          </p>

        </div>

      </div>
    </section>
  );
}