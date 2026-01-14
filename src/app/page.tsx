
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
      <div className="arrow-label write-label" style={{top: '35px', left: '575px', width: '68px', fontSize: '10px'}}>Pull pipeline config</div>
<svg className="arrow-read" width="150" height="250" viewBox="0 0 150 250" style={{top: '46px', left: '460px'}}><defs><marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#D71010"></polygon></marker></defs><path d="M0 0 h90 v53" stroke="#D71010" strokeWidth="1" fill="none" strokeDasharray="5,5" markerEnd="url(#arrowhead-red)"></path></svg>
<div className="arrow-label write-label" style={{top: '35px', left: '475px', width: '50px', fontSize: '10px'}}>Pull results</div><svg className="arrow-read" width="150" height="250" viewBox="0 0 150 250" style={{top: '43px', left: '540px'}}><defs><marker id="arrowhead-red" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#D71010"></polygon></marker></defs><path d="M120 5 L 20 5 L 20 55" stroke="#D71010" strokeWidth="1" fill="none" strokeDasharray="5,5" markerEnd="url(#arrowhead-red)"></path></svg>
      <svg
        className="arrow-animated animation-step-1"
        width="180"
        height="40"
        viewBox="0 0 180 40"
        style={{top: '145px', left: '190px'}}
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
          x2="155"
          y2="20"
          stroke="#000"
          strokeWidth="2"
          strokeDasharray="5,5"
          markerEnd="url(#arrowhead)"
        />
      </svg>
      
      {/* Red Arrow from Ingestion to Airflow */}
      <svg
        className="arrow-animated-red pi-tregger animation-step-1"
        width="20"
        height="490"
        viewBox="0 0 20 230"
        style={{top: '115px', left: '390px'}}
      >
        <defs>
          <marker
            id="arrowhead-red-up"
            markerWidth="10"
            markerHeight="7"
            refX="10"
            refY="3.5"
            orient="auto"
          >
            <polygon points="10 0, 0 3.5, 10 7" fill="red" />
          </marker>
          <marker
            id="arrowhead-red-down"
            markerWidth="10"
            markerHeight="7"
            refX="0"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="red" />
          </marker>
        </defs>
        <line
          x1="10"
          y1="350"
          x2="10"
          y2="10"
          stroke="red"
          strokeWidth="1.5"
          strokeDasharray="5,5"
          markerStart="url(#arrowhead-red-up)"
          markerEnd="url(#arrowhead-red-down)"
        />
      </svg>
      <div className="arrow-label animation-step-1" style={{top: '430px', left: '360px', width: '60px', background: '#eef0f4'}}>Trigger & wait</div>


      <svg className="arrow-animated-red first pp-tregger animation-step-3" width="20" height="490" viewBox="0 0 20 230" style={{top: '200px', left: '515px'}}>
        <defs>
          <marker
            id="arrowhead-red-up"
            markerWidth="10"
            markerHeight="7"
            refX="10"
            refY="3.5"
            orient="auto"
          >
            <polygon points="10 0, 0 3.5, 10 7" fill="red" />
          </marker>
          <marker
            id="arrowhead-red-down"
            markerWidth="10"
            markerHeight="7"
            refX="0"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="red" />
          </marker>
        </defs>
        <line x1="10" y1="262" x2="10" y2="10" stroke="red" strokeWidth="1.5" strokeDasharray="5,5" markerStart="url(#arrowhead-red-up)" markerEnd="url(#arrowhead-red-down)"></line>
      </svg>
      <div className="arrow-label animation-step-3" style={{top: '430px', left: '485px', width: '60px', background: '#eef0f4'}}>Trigger & wait</div>

      <svg className="arrow-animated-red second ap-tregger animation-step-5" width="20" height="210" viewBox="0 0 20 230" style={{top: '425px', left: '640px'}}>
        <defs>
          <marker
            id="arrowhead-red-up"
            markerWidth="10"
            markerHeight="7"
            refX="10"
            refY="3.5"
            orient="auto"
          >
            <polygon points="10 0, 0 3.5, 10 7" fill="red" />
          </marker>
          <marker
            id="arrowhead-red-down"
            markerWidth="10"
            markerHeight="7"
            refX="0"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="red" />
          </marker>
        </defs>
        <line x1="10" y1="175" x2="10" y2="10" stroke="red" strokeWidth="1.5" strokeDasharray="5,5" markerStart="url(#arrowhead-red-up)" markerEnd="url(#arrowhead-red-down)"></line>
      </svg>
      <div className="arrow-label animation-step-5" style={{top: '485px', left: '620px', width: '60px', background: '#eef0f4'}}>Trigger & wait</div>

      <svg className="arrow-animated-red thirth ep-tregger animation-step-6" width="20" height="250" viewBox="0 0 20 230" style={{top: '500px', left: '765px'}}>
        <defs>
          <marker
            id="arrowhead-red-up"
            markerWidth="10"
            markerHeight="7"
            refX="10"
            refY="3.5"
            orient="auto"
          >
            <polygon points="10 0, 0 3.5, 10 7" fill="red" />
          </marker>
          <marker
            id="arrowhead-red-down"
            markerWidth="10"
            markerHeight="7"
            refX="0"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill="red" />
          </marker>
        </defs>
        <line x1="10" y1="80" x2="10" y2="10" stroke="red" strokeWidth="1.5" strokeDasharray="5,5" markerStart="url(#arrowhead-red-up)" markerEnd="url(#arrowhead-red-down)"></line>
      </svg>
      <div className="arrow-label animation-step-6" style={{top: '530px', left: '745px', width: '60px', background: '#eef0f4'}}>Trigger & wait</div>

      {/* Write arrow */}
      <svg className="arrow-write animation-step-2" width="490" height="20" viewBox="0 0 510 20" style={{top: '143px', left: '425px'}}><defs><marker id="arrowhead-black" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="black"></polygon></marker></defs><line x1="0" y1="10" x2="450" y2="10" stroke="#000" strokeWidth={2} markerEnd="url(#arrowhead-black)"></line></svg>
      <div className="arrow-label write-label animation-step-2" style={{top: '143px', left: '550px'}}>Write</div>
<svg className="arrow-animated schema-pro animation-step-4" width="460" height="40" viewBox="0 0 485 40" style={{top: '150px', left: '420px'}}><defs><marker id="arrowhead-yellow" markerWidth="10" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse"><polygon points="0 0, 6 4, 0 6" fill="#F4B000"></polygon></marker></defs><line x1="10" y1="20" x2="485" y2="20" stroke="#FFAE00" strokeWidth="2" strokeDasharray="3,5" markerStart="url(#arrowhead-yellow)"></line></svg>
<div className="arrow-label read-label schema-pro animation-step-4" style={{top: '160px', left: '580px'}}>Read schema</div>
      
      {/* Read arrow */}
      <svg className="arrow-read animation-step-3" width="620" height="320" viewBox="0 0 620 320" style={{top: '179px', left: '505px'}}><defs><marker id="arrowhead-blue" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#4B8BBE"></polygon></marker></defs><path d="M370 5 L 20 5 L 20 40" stroke="#4B8BBE" strokeWidth={2} fill="none" strokeDasharray="5,5" markerEnd="url(#arrowhead-blue)"></path></svg>
      <div className="arrow-label read-label animation-step-3" style={{top: '174px', left: '690px'}}>Read</div>

<svg className="arrow-write pro animation-step-4" width="350" height="20" viewBox="0 0 510 20" style={{top: '230px', left: '550px'}}><defs><marker id="arrowhead-black" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="black"></polygon></marker></defs><line x1="0" y1="10" x2="450" y2="10" stroke="#000" strokeWidth={2} markerEnd="url(#arrowhead-black)"></line></svg>
<div className="arrow-label write-label animation-step-4" style={{top: '230px', left: '650px'}}>Write</div>
<svg className="arrow-animated schema-pro animation-step-4" width="335" height="40" viewBox="0 0 335 40" style={{top: '235px', left: '540px'}}><defs><marker id="arrowhead-yellow" markerWidth="10" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse"><polygon points="0 0, 6 4, 0 6" fill="#F4B000"></polygon></marker></defs><line x1="10" y1="20" x2="323" y2="20" stroke="#FFAE00" strokeWidth="2" strokeDasharray="3,5" markerStart="url(#arrowhead-yellow)"></line></svg>
<div className="arrow-label read-label schema-pro animation-step-4" style={{top: '245px', left: '720px'}}>Read schema</div>

<svg className="arrow-read sd-ap animation-step-5" width="420" height="320" viewBox="0 0 420 320" style={{top: '265px', left: '625px'}}><defs><marker id="arrowhead-blue" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#4B8BBE"></polygon></marker></defs><path d="M250 5 L 20 5 L 20 45" stroke="#4B8BBE" strokeWidth={2} fill="none" strokeDasharray="5,5" markerEnd="url(#arrowhead-blue)"></path></svg>
<div className="arrow-label read-label pro animation-step-5" style={{top: '260px', left: '700px'}}>Read</div>
<svg className="arrow-write agg animation-step-6" width="350" height="20" viewBox="0 0 510 20" style={{top: '330px', left: '675px'}}><defs><marker id="arrowhead-black" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="black"></polygon></marker></defs><line x1="0" y1="10" x2="275" y2="10" stroke="#000" strokeWidth={2} markerEnd="url(#arrowhead-black)"></line></svg>
<div className="arrow-label write-label write-label-agg animation-step-6" style={{top: '330px', left: '750px'}}>Write</div>
<svg className="arrow-animated schema-agg animation-step-6" width="355" height="40" viewBox="0 0 355 40" style={{top: '335px', left: '665px'}}><defs><marker id="arrowhead-yellow" markerWidth="10" markerHeight="6" refX="3" refY="3" orient="auto-start-reverse"><polygon points="0 0, 6 3, 0 6" fill="#F4B000"></polygon></marker></defs><line x1="10" y1="20" x2="205" y2="20" stroke="#FFAE00" strokeWidth="2" strokeDasharray="3,5" markerStart="url(#arrowhead-yellow)"></line></svg>
<div className="arrow-label read-label schema-agg animation-step-6" style={{top: '345px', left: '720px'}}>Read schema</div>
<svg className="arrow-write agg animation-step-6" width="20" height="60" viewBox="0 0 20 30" style={{top: '157px', left: '1070px'}}><defs><marker id="arrowhead-black" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="black"></polygon></marker></defs><line x1="10" y1="40" x2="10" y2="10" stroke="#000" strokeWidth="1.5" markerEnd="url(#arrowhead-black)"></line></svg>
<svg className="arrow-animated animation-step-6" width="125" height="60" viewBox="0 0 130 60" style={{left: '920px', top: '155px'}}><defs><marker id="arrowhead-up" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><polygon points="6 0, 0 3, 6 6" fill="#000"></polygon></marker><marker id="arrowhead-down" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><polygon points="0 0, 6 3, 0 6" fill="#000"></polygon></marker></defs><path d="M10 20 H115 Q125 20 125 25 V55" fill="none" stroke="#000" strokeWidth="1" strokeDasharray="6 6" markerStart="url(#arrowhead-up)" markerEnd="url(#arrowhead-down)"></path></svg>
<svg className="arrow-animated animation-step-6" width="115" height="20" viewBox="0 90 20" style={{left: '920px',top: '245px'}}><defs><marker id="arrowhead-down" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><polygon points="0 0, 6 3, 0 6" fill="#000"></polygon></marker><marker id="arrowhead-up" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><polygon points="6 0, 0 3, 6 6" fill="#000"></polygon></marker></defs><line x1="15" y1="10" x2="90" y2="10" stroke="#000" strokeWidth="1" strokeDasharray="5,5" markerStart="url(#arrowhead-up)" markerEnd="url(#arrowhead-down)"></line></svg>
<svg className="arrow-animated animation-step-6" width="300" height="45" viewBox="0 0 300 45" style={{left: '920px',top: '290px'}}><defs><marker id="arrowhead-black" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><polygon points="0 0, 6 3, 0 6" fill="#000"></polygon></marker></defs><path d="M10 45 H115 Q125 45 125 35 V25" fill="none" stroke="#000" strokeWidth="1" strokeDasharray="6 6" markerEnd="url(#arrowhead-black)"></path></svg>
<svg className="arrow-read animation-step-6" width="280" height="180" viewBox="0 0 280 180" style={{
    left: '920px',
    top: '325px',
}}>
  <defs>
    <marker id="arrowhead-black" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
      <polygon points="0 0, 6 3, 0 6" fill="#000"></polygon>
    </marker>
  </defs>
  <path d="M10 20 H130 Q140 20 140 30 V145" fill="none" stroke="#000" strokeWidth="1" markerEnd="url(#arrowhead-black)"></path>
</svg>
<svg className="arrow-read animation-step-6" width="280" height="180" viewBox="0 0 280 180" style={{
    left: '920px',
    top: '340px',
}}>
  <defs>
    <marker id="arrowhead-black" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
      <polygon points="0 0, 6 3, 0 6" fill="#000"></polygon>
    </marker>
  </defs>
  <path d="M10 20 H40 Q50 20 50 30 V130" fill="none" stroke="#000" strokeWidth="1" markerEnd="url(#arrowhead-black)"></path>
</svg>
<svg className="arrow-read animation-step-6" width="140" height="120" viewBox="0 0 140 120" style={{
    left: '785px',
    top: '420px',
}}>
  <defs>
    <marker id="arrowhead-black" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
      <polygon points="0 0, 6 3, 0 6" fill="#000"></polygon>
    </marker>
  </defs>
  <path d="M10 20 H90 Q100 20 100 30 V50" fill="none" stroke="#000" strokeWidth="1" markerEnd="url(#arrowhead-black)"></path>
</svg>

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
        <svg width="220" height="550" viewBox="0 0 220 550" style={{position:'absolute', left: '1115px', top: '235px'}}>
  <defs>
    <marker id="arrowhead-black-up" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
      <polygon points="6 0, 0 3, 6 6" fill="#000"></polygon>
    </marker>
  <marker id="arrowhead-black-down" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
      <polygon points="0 0, 6 3, 0 6" fill="#000"></polygon>
    </marker></defs>
  <path d="M10 20 H70 Q90 20 90 40 V390 Q90 410 60 410 H50" fill="none" stroke="#000" strokeWidth="1.5" markerStart="url(#arrowhead-black-up)" markerEnd="url(#arrowhead-black-down)"></path>
</svg>
<div className="arrow-label read-label schema-agg" style={{top: '430px', left: '1170px', width: '60px'}}>Metadata pull, DQ execution</div>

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
          <svg className="arrow-write pro aa-od animation-step-1" width="230" height="20" viewBox="0 0 510 20" style={{top: '630px', left: '790px'}}><defs><marker id="arrowhead-black" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="black"></polygon></marker></defs><line x1="0" y1="10" x2="450" y2="10" stroke="#000" strokeWidth="2" markerEnd="url(#arrowhead-black)"></line></svg>
<div className="arrow-label read-label schema-agg animation-step-1" style={{top: '630px', left: '830px'}}>Data Quality results</div>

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
            <svg className="arrow-write pro animation-step-1" width="20" height="160" viewBox="0 0 40 160" style={{top: '625px', left: '1050px'}}><defs><marker id="arrowhead-meta" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto"><polygon points="0 0, 10 3.5, 0 7" fill="#952FE5"></polygon></marker></defs><line x1="10" y1="10" x2="10" y2="115" stroke="#952FE5" strokeWidth="3" markerEnd="url(#arrowhead-meta)"></line></svg>
          </div>
        </div>
      </section>
<svg className="arrow-animated bottom-ar animation-step-1" width="680" height="110" viewBox="0 0 680 110" style={{left: '520px', top: '660px', position: 'absolute'}}>
  <defs>
    <marker id="arrowhead-black" markerWidth="6" markerHeight="6" refX="8" refY="3" orient="auto">
      <polygon points="0 0, 6 3, 0 6" fill="#000"></polygon>
    </marker>
  </defs>
  <path d="M 20 10  V80  Q 20 95 35 95 H470" fill="none" stroke="#000" strokeWidth="1" strokeDasharray="6 6" markerEnd="url(#arrowhead-black)"></path>
</svg>
<div className="arrow-label read-label schema-agg animation-step-1" style={{top: '745px', left: '720px', background: '#ffffff'}}>Notifications &amp; events</div>

      {/* SLACK */}
      <footer className="slack">
        <Image
          src="https://stage.aristeksystems.com/wp-content/uploads/2025/12/Frame-1171275904-6.png"
          width={40}
          height={40}
          alt="Slack icon"
        />
        <span>Slack</span>
      </footer>
    </div>
  );
}
