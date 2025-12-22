'use client';

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="diagram">
      {/* Animated Arrow */}
      <svg
        className="arrow-animated"
        width="150"
        height="40"
        viewBox="0 0 150 40"
        style={{top: '135px'}}
      >
        <defs>
          <marker
            id="arrowhead"
            markerWidth="10"
            markerHeight="7"
            refX="0"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" />
          </marker>
        </defs>
        <line
          x1="10"
          y1="20"
          x2="105"
          y2="20"
          stroke="#000"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerEnd="url(#arrowhead)"
        />
      </svg>

      {/* Red Arrows to Airflow */}
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{zIndex: 10}}
      >
        <defs>
          <marker
            id="arrowhead-red-start"
            markerWidth="7"
            markerHeight="7"
            refX="7"
            refY="3.5"
            orient="auto"
          >
            <polygon points="7 3.5, 0 7, 0 0" fill="red" />
          </marker>
          <marker
            id="arrowhead-red-end"
            markerWidth="7"
            markerHeight="7"
            refX="0"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 3.5, 7 7, 7 0" fill="red" />
          </marker>
        </defs>

        {/* Arrow from Ingestion to Airflow */}
        <line
          x1="375"
          y1="470"
          x2="375"
          y2="690"
          stroke="red"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerStart="url(#arrowhead-red-start)"
          markerEnd="url(#arrowhead-red-end)"
          className="arrow-animated-red"
        />
        {/* Arrow from Processing to Airflow */}
        <line
          x1="500"
          y1="470"
          x2="500"
          y2="690"
          stroke="red"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerStart="url(#arrowhead-red-start)"
          markerEnd="url(#arrowhead-red-end)"
          className="arrow-animated-red"
        />
        {/* Arrow from Aggregation to Airflow */}
        <line
          x1="625"
          y1="470"
          x2="625"
          y2="690"
          stroke="red"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerStart="url(#arrowhead-red-start)"
          markerEnd="url(#arrowhead-red-end)"
          className="arrow-animated-red"
        />
        {/* Arrow from Export to Airflow */}
        <line
          x1="750"
          y1="470"
          x2="750"
          y2="690"
          stroke="red"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerStart="url(#arrowhead-red-start)"
          markerEnd="url(#arrowhead-red-end)"
          className="arrow-animated-red"
        />
      </svg>
      <div className="red-arrow-label" style={{position: 'absolute', top: '560px', left: '330px', zIndex: 11}}>Trigger & wait</div>
      <div className="red-arrow-label" style={{position: 'absolute', top: '560px', left: '455px', zIndex: 11}}>Trigger & wait</div>
      <div className="red-arrow-label" style={{position: 'absolute', top: '560px', left: '580px', zIndex: 11}}>Trigger & wait</div>
      <div className="red-arrow-label" style={{position: 'absolute', top: '560px', left: '705px', zIndex: 11}}>Trigger & wait</div>

      {/* DATA SOURCES */}
      <aside className="data-sources">
        <h3>Data Sources</h3>
        <ul className="sources-list">
          <li>
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/system-uicons_cylinder.png"
              width={24}
              height={24}
              alt="Cylinder icon"
            />
            Cargo Mgmt
          </li>
          <li>
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/system-uicons_cylinder.png"
              width={24}
              height={24}
              alt="Cylinder icon"
            />
            WMS
          </li>
          <li>
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/system-uicons_cylinder.png"
              width={24}
              height={24}
              alt="Cylinder icon"
            />
            ERP
          </li>
          <li>
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/system-uicons_cylinder.png"
              width={24}
              height={24}
              alt="Cylinder icon"
            />
            CRM
          </li>
          <li>
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/system-uicons_cylinder.png"
              width={24}
              height={24}
              alt="Cylinder icon"
            />
            Equipment IoT
          </li>
          <li>
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/system-uicons_cylinder.png"
              width={24}
              height={24}
              alt="Cylinder icon"
            />
            Airport Ops DB
          </li>
          <li>
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/system-uicons_cylinder.png"
              width={24}
              height={24}
              alt="Cylinder icon"
            />
            External feeds
          </li>
          <li>
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/system-uicons_cylinder.png"
              width={24}
              height={24}
              alt="Cylinder icon"
            />
            Security systems
          </li>
          <li>
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/system-uicons_cylinder.png"
              width={24}
              height={24}
              alt="Cylinder icon"
            />
            Manual Ops data
          </li>
        </ul>
      </aside>

      {/* AWS CLOUD */}
      <section className="aws-cloud">
        {/* TOP CONFIG */}
        <div className="top-config">
          <div className="card pink">
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/image-38.png"
              width={40}
              height={40}
              alt="AWS Systems Manager icon"
            />
            <span>AWS Systems Manager</span>
          </div>

          <div className="card pink">
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/image-39.png"
              width={40}
              height={40}
              alt="App Config icon"
            />
            <span>App Config</span>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="main-grid">
          {/* AWS GLUE */}
          <div className="box glue">
            <h4>AWS Glue</h4>
            <div className="pipeline ingestion">
              <Image
                src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/image-34.png"
                width={40}
                height={40}
                alt="Pipeline icon"
              />
              <span>Ingestion pipeline</span>
            </div>

            <div className="pipeline processing">
              <Image
                src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/image-34.png"
                width={40}
                height={40}
                alt="Pipeline icon"
              />
              <span>Processing pipeline</span>
            </div>

            <div className="pipeline aggregation">
              <Image
                src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/image-34.png"
                width={40}
                height={40}
                alt="Pipeline icon"
              />
              <span>Aggregation pipeline</span>
            </div>

            <div className="pipeline export">
              <Image
                src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/image-34.png"
                width={40}
                height={40}
                alt="Pipeline icon"
              />
              <span>Export pipeline</span>
            </div>
          </div>
          <div className="box-right">
            <div className="top-side">
              {/* S3 */}
              <div className="box s3">
                <h4>S3</h4>
                <div className="bucket bronze">
                  <div
                    data-role="visual-anchor"
                    className="relative w-10 h-10"
                  >
                    <Image
                      src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275904-7.png"
                      width={40}
                      height={40}
                      alt="Bronze data bucket"
                    />
                    <Popover>
                      <PopoverTrigger asChild>
                        <div
                          data-role="interactive-layer"
                          className="absolute top-0 right-0 w-4 h-4 bg-blue-500 rounded-full cursor-pointer flex items-center justify-center text-white text-xs"
                        >
                          !
                        </div>
                      </PopoverTrigger>
                      <PopoverContent className="w-80">
                        <div className="grid gap-4">
                          <div className="space-y-2">
                            <h4 className="font-medium leading-none">
                              Bronze data
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Raw ingestion - batch and streaming data stored in
                              S3 with source metadata and timestamps, -
                              ingestion via Glue jobs and optional Kafka / IoT
                              streams.
                            </p>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                  <span>Bronze data</span>
                </div>

                <div className="bucket silver">
                  <div
                    data-role="visual-anchor"
                    className="relative w-10 h-10"
                  >
                    <Image
                      src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275905-1.png"
                      width={40}
                      height={40}
                      alt="Silver data bucket"
                    />
                    <Popover>
                      <PopoverTrigger asChild>
                        <div
                          data-role="interactive-layer"
                          className="absolute top-0 right-0 w-4 h-4 bg-blue-500 rounded-full cursor-pointer flex items-center justify-center text-white text-xs"
                        >
                          !
                        </div>
                      </PopoverTrigger>
                      <PopoverContent className="w-80">
                        <div className="grid gap-4">
                          <div className="space-y-2">
                            <h4 className="font-medium leading-none">
                              Silver data
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Cleaned and structured: - schema enforcement,
                              deduplication, standardization, - structured
                              datasets aligned with the domain model.
                            </p>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                  <span>Silver data</span>
                </div>

                <div className="bucket gold">
                  <div
                    data-role="visual-anchor"
                    className="relative w-10 h-10"
                  >
                    <Image
                      src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275904-1.png"
                      width={40}
                      height={40}
                      alt="Gold data bucket"
                    />
                    <Popover>
                      <PopoverTrigger asChild>
                        <div
                          data-role="interactive-layer"
                          className="absolute top-0 right-0 w-4 h-4 bg-blue-500 rounded-full cursor-pointer flex items-center justify-center text-white text-xs"
                        >
                          !
                        </div>
                      </PopoverTrigger>
                      <PopoverContent className="w-80">
                        <div className="grid gap-4">
                          <div className="space-y-2">
                            <h4 className="font-medium leading-none">
                              Gold data
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              Aggregated and ML-ready: - business metrics,
                              operational KPIs, and feature tables, - business
                              logic applied (turnaround windows, SLA intervals,
                              delay outcomes).
                            </p>
                          </div>
                        </div>
                      </PopoverContent>
                    </Popover>
                  </div>
                  <span>Gold data</span>
                </div>
              </div>

              {/* ANALYTICS */}
              <div className="box analytics">
                <div className="card quick-sight">
                  <Image
                    src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275904-12.png"
                    width={50}
                    height={50}
                    alt="Amazon QuickSight icon"
                  />
                  <span>Amazon QuickSight</span>
                </div>

                <div className="card athena">
                  <Image
                    src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275904-2.png"
                    width={50}
                    height={50}
                    alt="Amazon Athena icon"
                  />
                  <span>Amazon Athena</span>
                </div>
              </div>
            </div>

            {/* MID BLOCKS (между S3 и EKS) */}
            <div className="mid-blocks">
              <div className="card">
                <Image
                  src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275904-13.png"
                  width={40}
                  height={40}
                  alt="External systems icon"
                />
                <span>External systems</span>
              </div>

              <div className="card">
                <Image
                  src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275904-9.png"
                  width={40}
                  height={40}
                  alt="Training Pipeline icon"
                />
                <span>Training Pipeline</span>
              </div>

              <div className="card">
                <Image
                  src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275904-10.png"
                  width={40}
                  height={40}
                  alt="Serving Pipeline icon"
                />
                <span>Serving Pipeline</span>
              </div>
            </div>
          </div>
        </div>

        {/* AWS EKS */}
        <div className="eks-wide">
          <div className="eks-header">
            <Image
              src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/image-37.png"
              width={40}
              height={40}
              alt="AWS EKS icon"
            />
            <span>AWS EKS</span>
          </div>

          <div className="eks-services">
            <div className="eks-sub airflow">
              <Image
                src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275885-1.png"
                width={40}
                height={40}
                alt="Apache Airflow icon"
              />
              <span>Apache Airflow</span>
            </div>

            <div className="eks-sub">
              <Image
                src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/image-41.png"
                width={40}
                height={40}
                alt="Open Metadata icon"
              />
              <span>Open Metadata</span>
            </div>
          </div>
        </div>
      </section>

      {/* SLACK */}
      <footer className="slack">
        <Image
          src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275904-11.png"
          width={40}
          height={40}
          alt="Slack icon"
        />
        <span>Slack</span>
      </footer>
    </div>
  );
}
