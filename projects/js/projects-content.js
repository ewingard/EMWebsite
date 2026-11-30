/* =====================================================
   PROJECT CONTENT
   projects-content.js

   This file contains ONLY project data.

   The book engine does not care what the project is.
   It simply receives project/page objects and renders them.
===================================================== */

const projects = [
    {
        id: "hms",

        title: "Digital Humanities Research Project",

        shelf: 1,

        color: "#747373", 

        accent: "#d6ad57",

        width: 53,

        height: 275,

        decoration: "lines",

        rotation: "",

        pages: [
            {
                number: 1,

                label: "Background",

                title: "Humor Me, Stranger",

                content: `<p>
                The 'Humor Me, Stranger' digital humanities project is a research project that aims
                to answer historical questions using a combined effort of computational methods, historical datasets, and archival materials to reconstruct, analyze,
                and communicate the historical geographies of medical knowledge networks in the 18th and 19th century Lowcountry.
                </p>`
            },

            {
                number: 2,

                label: "Background",

                content: `<p>
                My goal for this project is to be a multi-year effort that should culminate in offshoot mini-projects which serve to grow my skills
                in the digital humanities, including:
                <ul>
                    <li>TEI-encoding</li>
                    <li>Linked data and semantic web (OWL)</li>
                    <li>Historical GIS, using R and QGIS</li>
                    <li>Reproducible, open research following FAIR principles</li>
                    <li>Qualitative analyses and coding</li>
                    <li>Computational methods in history</li>
                </p>`
            },

            {
                number: 3,

                label: "Research Questions",

                title: "Guiding Research Questions",

                content: `<p>
                In this project, I have multiple lines of inquiry that are guiding my research:
                <ul>
                    <li>In what way is authority established during medical knowledge production in 18th/19th c. Charleston?</li>
                    <li>How might we recover the medical knowledge contributions of enslaved people, indigenous people, and other silenced groups?</li>
                    <ul>  
                        <li>What influences in medical knowledge can be reconstructed using a medical pluralist focus, if any?</li>
                    </ul>
                    <li>What can networks of medical knowledge tell us about social, economic, and geographic conditions?</li>
                </p>`
            },

            {
                number: 4,

                label: "Methods",

                title: "Research Methodology",

                content: `<p>
                For this project, I am using multiple methods to analyze and reconstruct medical knowledge networks:
                <ul>
                    <li>Archival research</li>
                    <li>Historical databases: creating a custom controlled vocabulary database via <a href="https://chsmed.wikibase.cloud/wiki/" target="_blank">Wikibase</a></li>
                </p>`
            },

            {
                number: 5,

                label: "Database",

                title: "Wikibase Ontology",

                content: `<p>
                I created a custom ontology for my Wikibase to link data between people, organizations, diseases, medical theories, treatments, and geographic locations.
                You can download a CSV of my Property Register and Class Register below to reuse the ontology and view opportunities to use the linked data.
                <ul>
                    <li><a href="/assets/media/hms/WikibasePropertyRegister.csv">Property Register CSV <i class="fa-solid fa-file-csv"></i></a></li>
                    <li><a href="/assets/media/hms/WikibaseClassRegister.csv">Class Register CSV <i class="fa-solid fa-file-csv"></i></a></li></ul>
                </p>`
            }

        ]
    }, 

    {
        id: "",

        title: "Interpretive Exhibits",

        shelf: 1,

        color: "#3b3838",

        accent: "#d6ad57",

        width: 30,

        height: 295,

        decoration: "ornament",

        rotation: ".1deg",

        pages: [
            {
                number: 1,

                label: "Background",

                title: "Heritage Interpretation Exhibits",

                content: `<p>
                <strong> THIS PROJECT IS CURRENTLY UNDERWAY</strong><br>
                <br>
                During the Fall 2026 semester for my Master's degree in History, 
                I took a course on Heritage Interpretation taught by Erica Veal
                at the <a href="https://avery.charleston.edu/" target="_blank">Avery Research Center</a>. In this course, we completed the 
                <a href="https://www.nai-us.org/" target="_blank">National Association for Interpretation</a>
                Certified Interpretive Guide (CIG) course, as well as completing two
                exhibits that will be physically available at the Avery Research Center come Spring 2027.
                In groups, we created a physical and digital interpretive exhibits for topics
                relating to the Avery Research Center. My group focused on African American burial grounds
                in Downtown Charleston, with both exhibits using archival material to inform us on the topic. 
                </p>`
            },
            {
                number: 2,

                label: "Exhibits",

                title: "Physical Exhibit",

                content: `<p>
                    Using synthesized material used in the digital exhibits written by the group, I created a physical panel discussing burial societies in Charleston, South Carolina. 
                    At this time, a reception is anticipated during the Spring 2027 semester, when the exhibits are mounted at the Avery Research Center for African American History.
                    A pdf version of my work submitted for <a href="/assets/media/experience/BurialSocieties-GraveMatters.pdf" target="blank">the physical panel is available for viewing/download here. <i class="fa-solid fa-file-image"></i></a>
                </p>`
            },

            {
                number: 2,

                label: "Exhibits",

                title: "Digital Exhibit",

                content: `<p>
                    The digital exhibit will be located on the <a href="https://discovering.charleston.edu/" target="_blank">Documenting our Past digital history platform</a>, affiliated with the College of Charleston.
                    In the Spring 2027 semester, the digital exhibits will be available in the "Avery and its Legacies" 'tour,' which corresponds to the physical panels available in the Avery Research Center.
                    My interpretive stories focused on the Brown Fellowship Society and the cemetery located at 106 Coming Street, site of the former YWCA building and the future Coming Street Commons project. 
                </p>`
            }
        ]

    },

    // {
    //     id: "masters",

    //     title: "Master's Thesis",
        
    //     shelf: 1,

    //     color: "black",

    //     accent: "#d6ad57",

    //     width: 53,

    //     height: 275,

    //     rotation: "1deg",

    //     decoration: "panel",

    //     pages: [
    //         {
    //             number: 1,

    //             label: "Background",

    //             title: "Topic",

    //             content: `<p>
    //             <strong>THIS PROJECT IS CURRENTLY UNDERWAY</strong><br>
    //             </p>`
    //         }
    //     ]
    // },

    // {
    // id: "archives",

    //     title: "Archival Deterioration",

    //     shelf: 1,

    //     color: "#502a0c",

    //     accent: "#d6ad57",

    //     width: 30,

    //     height: 250,

    //     decoration: "ornament",

    //     rotation: "1.2deg",

    //     pages: [
    //         {
    //             number: 1,

    //             label: "Preface",

    //             title: "Archival Deterioration",

    //             content: `<p>
    //             <strong> THIS PROJECT IS UPCOMING</strong><br>
    //             <br>
    //             Soon, I will be completing a project to assess degredation of our archival audiovisual (A/V) materials
    //             located in <a href="https://speccoll.charleston.edu/" target="_blank">Special Collections.</a></p>
    //             <p>
    //                 I will be using a rubric co-created by the College of Charleston's Manager of Archival Processing and the Dean of Collections.
    //                 This rubric will allow me to assess archival material degradation in Special Collections, specifically focusing on audio/visual material, using three senses:
    //                 <ul>
    //                     <li><strong>Sight</strong></li>
    //                         <ul><li>Dry rot, discoloration, damage</li></ul>
    //                     <li><strong>Smell</strong></li>
    //                         <ul><li>Vinegarizing, moldy/chemical smells</li></ul>
    //                     <li><strong>Touch</strong></li>
    //                         <ul><li>Brittle or damp texture</li></ul>
    //             </p> 
    //             </p>`
    //         },

    //         {
    //             number: 2,

    //             label: "Background",

    //             title: "Archival Deterioration",

    //             content: `<p>
    //                 Archives are meant to preserve archival material to provide access to this important, historic material for future generations.
    //                 Despite archivists' best efforts material still degrades over time. Certain
    //                 <a href="https://info.gaylord.com/resources/agents-of-deterioration">"agents of deterioration"</a>
    //                 can impact preservation efforts and make material degrade even <i>faster</i>.</p>
    //               `
    //         }
    //     ]

    // },

    {
        id: "volunteer",

        title: "Volunteering Efforts",

        shelf: 1,

        color: "#6b4423",

        width: 60,

        height: 300,

        pages: [
            {
                number: 1,

                label: "Background",

                title: "Volunteering Efforts",

                content: `<p>
                    This book outlines my current and previous volunteering efforts, including
                    transcription, metadata, archiving, software documentation development, and leadership.
                </p>
                        <div class="chart-block">
                            <h3 class="chart-title">
                                Distribution of Efforts
                            </h3>

                        <div class="publication-chart-container">
                            <canvas
                                id="volunteerDistributionChart"
                                class="project-chart"
                                data-chart="volDist"
                                aria-label="Pie chart of volunteer efforts distribution">
                            </canvas>
                        </div>
                        </div>
                        <div class="chart-block">
                            <h3 class="chart-title">
                                Volunteering per Month
                            </h3>
                        <div class="publication-chart-container">
                            <canvas
                                id="volunteerMonthChart"
                                class="project-chart"
                                data-chart="volunteer-month"
                                aria-label="Chart of volunteering efforts per month"
                </div>
                </div>`

            },

            {
                number: 2,

                label: "Current - Transcription",

                title: "Citizen Archivist Missions - National Archives",

                content: `<p>
                I have transcribed 5 pages from the <a href="https://catalog.archives.gov/id/598" target="_blank">Records of the President's Commission on the Assassination of President Kennedy <i class="fa-solid fa-arrow-up-right-from-square"></i></a> campaign.<br>
                <br>
                <a href="https://www.archives.gov/citizen-archivist/missions" target="_blank">Citizen Archives Missions <i class="fa-solid fa-arrow-up-right-from-square"></i></a><br>
                </p>`
            },


            {
                number: 3,

                label: "Current - Transcription",

                title: "Colored Conventions Project - University of Delaware",

                content: `<p>
                I have transcribed 3 pages for the Colored Conventions Project (transcribing E.W. Harper's documents).<br>
                <br>
                <a href="https://coloredconventions.org/" target="_blank">Colored Conventions Project <i class="fa-solid fa-arrow-up-right-from-square"></i></a><br>
                </p>`
            },

            {
                number: 4,

                label: "Current - Transcription",

                title: "Lowcountry Digital Library and the South Carolina Historical Society",

                content:
                `<p>
                I have completed 4 transcriptions and translations for materials in French for the Lowcountry Digital Library and the South Carolina Historical Society.<br>
                <br>
                <a href="https://lcdl.library.cofc.edu/" target="_blank">LCDL <i class="fa-solid fa-arrow-up-right-from-square"></i></a><br>
                <a href="https://schistory.org/archives/start-research/" target="_blank">South Carolina Historical Society (SCHS) <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
                </p>`
            },

            {
                number: 5,

                label: "Current - Transcription",

                title: "By The People – Library of Congress",

                content: `<p>
                I have worked on 8 campaigns, 101 pages, and 141 total actions (saves, submits, and reviews) for the By The People transcription campaigns.<br>
                <br>
                <a href="https://crowd.loc.gov/" target="_blank">By The People <i class="fa-solid fa-arrow-up-right-from-square"></i></a><br>
                <a href="/assets/media/experience/ServiceLetter_LOC_082226.pdf" target="_blank">Download my Service Letter <i class="fa-solid fa-file-lines"></i></a>
                </p>
                    <h3 class="chart-title">
                        Types of Edits
                    </h3>
                <div class="publication-chart-container">
                    <canvas
                        id="locDistributionChart"
                        class="project-chart"
                        data-chart="locDist"
                        aria-label="Pie chart of volunteer edit types completed for the Library of Congress">
                    </canvas>
                </div>`
            },

            {
                number: 6,

                label: "Current - Metadata & Translation",

                title: "OpenLibrary and the Internet Archive",

                content: `<p>
                    I have updated 143 metadata records for over 28 books and 9 authors. I am a Librarian-In-Training to help with merging and metadata with the Library. I have also translated 35 technical words/phrases for OpenLibrary documentation.<br>
                    <br>
                    <a href="https://openlibrary.org/">Open Library <i class="fa-solid fa-arrow-up-right-from-square"></i></a><br>
                    <a href="https://archive.org/">Internet Archive <i class="fa-solid fa-arrow-up-right-from-square"></i></a><br>
                </p>
                <h3 class="chart-title">
                        Types of Edits
                    </h3>
                <div class="publication-chart-container">
                    <canvas
                        id="openLibEditsChart"
                        class="project-chart"
                        data-chart="openLibEdits"
                        aria-label="Chart of volunteering efforts per month"
                </div>`
            },

            {
                number: 7,

                label: "Current - Archives",

                title: "Social Networks and Archival Contexts (SNAC)",

                content: `<p>
                    I am currently an editor for the <a href="https://snaccooperative.org/">Social Networks and Archival Contexts <i class="fa-solid fa-arrow-up-right-from-square"></i></a> Cooperative.<br>
                    <br>
                </p>
                <div class="chart-block">
                    <h3 class="chart-title">
                        Distribution of Efforts
                    </h3>

                    <div class="publication-chart-container">
                        <canvas
                            id="snacDistributionChart"
                            class="project-chart"
                            data-chart="snacDist"
                            aria-label="Pie chart of volunteer efforts distribution for SNAC">
                        </canvas>
                    </div>
                    </div>
                    <div class="chart-block">
                        <h3 class="chart-title">
                            Types of Edits
                        </h3>
                    <div class="publication-chart-container">
                        <canvas
                            id="snacEditsChart"
                            class="project-chart"
                            data-chart="snacEdits"
                            aria-label="Bar chart of edits made for SNAC"
                    </div>
                </div>`
            },

            {
                number: 8,

                label: "Current - Transcription",

                title: "Volunpeer - Digital Volunteer for the Smithsonian",

                content: `<p>
                I have reviewed 2 pages for the Smithsonian Volunpeer Program.<br>
                <br>
                <a href="https://transcription.si.edu/" target="_blank">Smithsonian Transcriptions <i class="fa-solid fa-arrow-up-right-from-square"></i></a><br>
                </p>`
            },

            {
                number: 9,

                label: "Current - Metadata",

                title: "Wikidata",

                content: `<p>
                    I have completed 470 edits on Wikidata across 76 unique records.
                </p>`

            },

            {
                number: 10,

                label: "Current - Transcription",

                title: "WikiSource",

                content: `<p>
                I have reviewed 18 pages for the 1933 North Dakota Session Laws project and 2 pages across 2 monthly projects.<br>
                <br>
                <a href="https://en.wikisource.org/wiki/Main_Page" target="_blank">WikiSource <i class="fa-solid fa-arrow-up-right-from-square"></i></a><br>
                <a href="https://en.wikisource.org/wiki/Special:Contributions/Ezardwizard" target="_blank">My Contributions <i class="fa-solid fa-arrow-up-right-from-square"></i></a><br>
                </p>`
            },
            {
                number: 11,

                label: "Current - Copyediting",

                title: "Wikipedia",

                content: `<p>
                    I have completed over 470 edits on Wikipedia and written 18 new articles, garnering over 1,876,978 views on articles I've edited.
                </p>
                <div class="chart-block">
                    <h3 class="chart-title">
                        Distribution of Efforts
                    </h3>

                    <div class="publication-chart-container">
                        <canvas
                            id="wikiDistributionChart"
                            class="project-chart"
                            data-chart="wikiDist"
                            aria-label="Pie chart of volunteer efforts distribution for Wikipedia">
                        </canvas>
                    </div>
                    </div>
                    <div class="chart-block">
                        <h3 class="chart-title">
                            Types of Edits
                        </h3>
                    <div class="publication-chart-container">
                        <canvas
                            id="wikiEditsChart"
                            class="project-chart"
                            data-chart="wikiEdits"
                            aria-label="Bar chart of edits made for Wikipedia"
                    </div>
                </div>`
            },

            {

                number: 12,

                label: "Current - Copyediting",

                title: "Wikipedia",

                content: `<p><br>
                    In addition to my regular Wikipedia edits, I have also participated in two Edit-a-thons:
                    <ul>
                    <li><strong>March 2026</strong>: Transatlantic Anti-Slavery Wiki Edit-a-thon, co-hosted by the University of Rochester and Leeds Library for Frederick Douglass Day</li>
                    <li><strong>September 2026</strong>: WikiProject Organized Labour Month Online Campaign Community Edit-a-thon</li>
                    <!-- Future Consideration- create/add js chart w/edit-a-thon stats via Excel -->
                </p>`
            },

            {
                number: 13,

                label: "Current - Transcription",

                title: "Zooniverse",

                content: `<p>
                I have reviewed/classified 8 pages across 3 projects, including:
                <ul>
                <li>The E.W. Harper papers for the Colored Conventions Project, at the University of Delaware</li>
                <li>USC Transcribes Together project, at the University of South Carolina.</li>
                <li>Snail Scribe Archive, at the Field Museum in Chicago, IL.</li></ul><br>
                <br>
                <a href="https://www.zooniverse.org/" target="_blank">Zooniverse <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
                </p>`
            },

            // {
            //     number: 13,

            //     label: "Future - Transcription",

            //     title: "Distributed Proofreaders",

            //     content: `<p>
            //     I am planning to volunteer with Project Gutenberg in the future, with their Distributed Proofreaders program.<br>
            //     <br>
            //     <a href="https://www.pgdp.net/c/" target="_blank">Distributed Proofreaders <i class="fa-solid fa-arrow-up-right-from-square"></i></a><br>
            //     <a href="https://www.gutenberg.org/" target="_blank">Project Gutenberg <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
            //     </p>`
            // },

            // {
            //     number: 14,

            //     label: "",

            //     title: "",

            //     content: `<p>
            //     </p>`
            // }
        ],
    },

    {
        id: "diglib",

        title: "Digital Library",

        shelf: 1,

        color: "#6b1313",

        accent: "#d6ad57",

        width: 75,

        height: 340,

        rotation: "-0.1deg",

        decoration: "panel",

        pages: [
            {
                number: 1,

                label: "Stats and Charts",

                title: "Digital Library Work",

                content: `<p>
                        Quantified achievements from when I started to now. Hover/tap for details.
                    </p>
                    <div class="chart-row">
                        <div class="chart-block">
                            <h3 class="chart-title">
                                Objects Processed
                            </h3>
                            <div class="publication-chart-container">
                                <canvas
                                    id="objects-type"
                                    class="project-chart"
                                    data-chart="objects-type"
                                    aria-label="Polar chart of digital library objects by type">
                                </canvas>
                            </div>
                        </div>
                        <div class="chart-block">
                        <h3 class="chart-title">Uploads per Month</h3>
                            <div class="publication-chart-container">
                                <canvas
                                    id="uploads-month"
                                    class="project-chart"
                                    data-chart="uploads-month"
                                    aria-label="Line chart showing uploads per month (4 weeks)">
                                </canvas>
                            </div>
                        </div>
                    </div>
                    <div class="publication-chart-container" id="doublechart-container">
                        <h3 class="chart-title">
                            Work Complete per Domain
                        </h3>
                            <canvas
                                id="workBreakdownChart"
                                class="project-chart"
                                data-chart="work-breakdown"
                                aria-label="Uploads by work per month">
                            </canvas>
                        </div>
                </p>`
            },

            {
                number: 2,

                label: "College of Charleston Libraries",

                title: "Digital Library Analyst",

                content: `<p>
                    As the Digital Library Analyst for the Lowcountry Digital Library at the College of Charleston, I...
                    <ul>
                        <li>Prepare materials for ingestion by digitizing materials, processing images, creating/quality checking metadata, and uploading to our repository & server</li>
                        <li>Support the Digital Services Coordinator with IT and backend management of 12 websites, 2 servers, and other triage, as needed.</li>
                        <li>Fix errors in LCDL material in the catalog and ensure parity between LCDL and SCDL.</li>
                        <li>Fulfill partner requests for archival masters and fixes</li>
                        <li>Create and edit documentation for manuals</li>
                </p>`
            },

            {
                number: 3,

                label: "Libraries vs. Archives",

                title:"Difference Between a Libraries and Archives",

                content: `<p><a href="https://www.lisedunetwork.com/difference-between-archives-and-libraries/" target="_blank">Libraries and archives</a> are similar, but distinct:</p>
                <p><strong>Libraries:</strong>
                    <ul>
                        <li>Material is organized using standardized classification systems, like Resource Description and Access (RDA) or Library of Congress classification.</li>
                        <li>Libraries often provide remote access to digital resources.</li></p>
                    </ul>
                <p>Archives:
                <ul>
                    <li>Material is often organized based on the order in which it originally arrived, or by using information about the object (creator, location, etc.)</li>
                    <li>Archival materials stay in place and require an in-person visit for access.</li>
                </ul>

                </p>`
            },

            {
                number: 4,

                label: "Lowcountry Digital Library/Archive",

                title: "Where the Lowcountry Digital Library Fits",

                content: `<p>
                    LCDL engages in the curated collection of digitized material from Special Collections and other partner
                    organizations to provide primary source material related to the Lowcountry, South Carolina, and other ties to the region.</p><br>
                    <p>LCDL provides access to historical and archival material by digitizing for partner institutions and Special Collections at the College of Charleston.
                    The Library of Congress Classification system is used for all material, with RDA rules for any metadata fields for local figures.</p>
                </p>`
            },

            {
                number: 5,

                label: "Digital Library Tasks",

                title: "Collection Processing and Ingestion",

                content: `
                <p>
                    <ol>
                    <li>Preserving historic documents by digitizing using the Bookeye 5 and Epson Expression 12000XL scanners in our Digitization Lab at the Library. The archival masters (scans) are TIFs</li>
                    <li>Using Photoshop to crop and de-skew the scans.</li>
                    <li>Create or quality check metadata for quality and adherence to LCDL Standards. This becomes a CSV file.</li>
                    <li>Check copyright for materials.</li>
                    <li>Uploading into our repository (ResourceSpace).</li>
                    <li>Uploading the archival masters and csv to our server for preservation.</li>
                </p>
                </p>`
            },

            {
                number: 6,

                label: "Digital Library Tasks",

                title: "Fixes and Parity with SCDL",

                content: `
                <p>
                    When I'm not uploading collection material, I am often fixing files in LCDL's catalog.</p>
                <p>
                    I will also update material (collection homepages and institution homepages) on the South Carolina Digital Library (SCDL). Material from LCDL gets harvested into SCDL and later
                    the Digital Public Library of America (DPLA). When material is available in the SCDL catalog, I will update homepages to ensure that material mirrors LCDL.
                    <ul><li>
                        I have updated approximately 54% of material available in LCDL's catalog during parity audits with SCDL.
                    </li></ul>
                </p>`
            },

            {
                number: 7,

                label: "Digital Library Tasks",

                title: "IT Triage and Website/Server Management",

                content: `
                <p>
                    LCDL manages 12 WordPress websites for the College of Charleston, which I update weekly. I also update
                    2 of our Windows servers for the Interlibrary Loan service and EzProxy.</p><br>
                <p>
                    I will also manage any social media messages that come through on Facebook or Instagram.</p><br>
                <p>
                    Lastly, I assist the Digital Services Coordinator with accessibility updates for our maintained websites.
                </p>`
            },

            {
                number: 8,

                label: "Digital Library Tasks",

                title: "DubBot and Accessibility",

                content: `
                <p>
                    I complete regular accessibility audits for the Avery Research Center's website (maintained by LCDL) via DubBot, a platform that does
                    weekly crawls and provides a "health check" for accessibility or other issues.
                </p>`
            },

            {
                number: 9,

                label: "Digital Library Tasks",

                title: "Partner Reference and Requests",

                content: `
                <p>
                    Sometimes, partners will reach out to me and request the original archival masters of images that are online. I will access
                    these requested images through our servers and securely send them to our partner organizations.</p>
                <p>
                    I also serve as the liaison for any fixes that need to be completed on the backend (including images and metadata).
                </p>`
            },

            {
                number: 10,

                label: "Digital Library Tasks",

                title: "Documentation",

                content: `
                <p>
                    I collaborate with other members of the LCDL team to create documentation on processes, pipelines, and technology.<br>
                    I have created manuals on:
                    <ul>
                        <li>How to use the Bookeye 5 scanner</li>
                        <li>an Oral History transcription pipeline</li>
                    </ul></p>
                <p>
                    And edited/provided feedback for manuals on:
                    <ul>
                        <li>Photoshop and croppping/de-skewing images</li>
                    </ul>
                </p>`
            },

            {
                number: 11,

                label: "Digital Library Tasks",

                title: "Professional Development and Associations",

                content: `
                <p>
                <ul>
                    <li>I became a member of the CALM (Charleston Archives, Libraries, and Museums) Council in August 2026.</li>
                    <ul>
                        <li>Workshops, meetings, and volunteer opportunities with partnering organizations</li>
                    </ul>
                    <li>I have attended the <a href="https://www.charleston-hub.com/" target="_blank">Charleston Conference</a> <!--two years in a row--> </li>
                    <li>I have presented at the LibLearning Retreat, a 2-day symposium hosted by the College of Charleston Libraries</li>
                    <ul>
                        <li>Citation listed in my <a href="#publications" target="_blank">Publications</a> project book. <a href="/assets/media/experience/LibLearning2026_DigitalLib.pdf" target="_blank">Presentation <i class="fa-solid fa-file-powerpoint" alt="powerpoint icon"></i></a></li>
                    </ul>
                    <li>Attended a tour of the <a href="https://charlestonlibrarysociety.org/legacy-conservation/" target="_blank">Charleston Library Society's book conservation workshop</a>.</li>
                </p>`
            },

            // {
            //     number: 12,

            //     label: "Digital Library Tasks",

            //     title: "",

            //     content: `
            //     <p>
            //     </p>`
            // }
        ]

    },

    {
        id: "publications",

        title: "Publications",

        shelf: 1,

        color: "#7f3213",

        accent: "#d6ad57",

        width: 38,

        height: 260,

        rotation: "-0.8deg",

        decoration: "lines",

        pages: [

            {
                number: 1,

                type: "intro",

                label: "Selected Work",

                title: "Publications",

                content: `
                    <p>
                        A collection of academic and
                        professional publications & presentations. Hover/tap for details.
                    </p>
                    <div class="chart-row">
                        <div class="chart-block">
                            <h3 class="chart-title">
                                Publications by Type
                            </h3>

                            <div class="publication-chart-container">
                                <canvas
                                    id="publicationTypeChart"
                                    class="project-chart"
                                    data-chart="publications"
                                    aria-label="Chart of publications by type and year">
                                </canvas>
                            </div>
                        </div>

                        <div class="chart-block">
                            <h3 class="chart-title">
                                Publications by Year
                            </h3>

                            <div class="publication-chart-container">
                                <canvas
                                    id="publicationYearChart"
                                    class="project-chart"
                                    data-chart="publications-year"
                                    aria-label="Chart showing publication amounts by year">
                                </canvas>
                            </div>
                        </div>
                    </div>

                    <div class="publication-chart-container" id="publication-role-container">
                        <h3 class="chart-title">
                            Publication Roles by Year
                        </h3>
                            <canvas
                                id="publicationRoleChart"
                                class="project-chart"
                                data-chart="publication-role"
                                aria-label="Chart showing publication roles by year">
                            </canvas>
                    </div>
                `
            },


            {
                number: 2,

                type: "text",

                label: "2026",

                title: "Current Publications & Presentations",

                content: `
                    <p>Wingard, E.M. (2026, August). Beyond the Black Box: Digital Library Workflows Behind the Lowcountry Digital Library. Presented at the LibLearning Rretreat, Charleston, SC.</p>

                    <p>
                        <a href="/assets/media/experience/LibLearning2026_DigitalLib.pdf" target="_blank">
                            Presentation <i class="fa-solid fa-file-powerpoint" alt="powerpoint icon"></i>
                        </a>
                    </p><br>
                    <p>
                        Nelson, K., R., Nelson, C. M., Johnson, M., <strong>Wingard, E. M.</strong>, Hudac, C. M. (2026, March & April). When a Face Feels Familiar: How Connections Influence Adolescent Brain Responses to Friend's Faces. <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/nelson_k_sra26.pdf" target="_blank">Presented at the 2026 Institute for Mind and Brain Conference: Creativity in Human and Artificial Systems, Columbia, SC; 2026 Society for Research on Adolescence Conference, Toronto, Canada.</a> |
                        <a href="/assets/media/experience/FamiliarFaces_Nelson.pdf"> PDF <i class="fa-solid fa-file-image" alt="image file icon"></i></a>
                        </p>`
            },

            {
                number: 3,

                type: "text",

                label: "Research",

                title: "2025",

                content: `<p> 
                <strong>Wingard, E.M.,</strong> Nelson, C.M., Xia, M., & Hudac, C.M. (2025, April). Is Friendship in the Cards? How Adolescent Brains Make Quantity Decisions Involving Friendship. <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/wingard_sans.pdf" target="_blank">Presented at the Social & Affective Neuroscience Society annual meeting, Chicago, IL.</a>
                | <a href="/assets/media/experience/Wingard_SANS_Final.pdf" target="_blank"> PDF <i class="fa-solid fa-file-image" alt="image file icon"></i></a>
                </p><br>
                <p>
                Arcement, J., Patel, M., <strong>Wingard, E.M.,</strong> Cheever, A., McFadden, J., Nelson, C.M., & Hudac, C.M. (2025, April). The Influence of Anxiety on Social Preferences in Adolescents: Exploring Group Size and Duration Choices. <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/discoverusc_fortuneteller-anxiety.pdf" target="_blank">Presented at DiscoverUSC, Columbia, SC.</a> 
                | <a href="/assets/media/experience/SocialAnxiety_ArcementPatel.pdf" target="_blank"> PDF <i class="fa-solid fa-file-image" alt="image file icon"></i></a>
                </p>`
            },

            {
                number: 4,

                type: "text",

                label: "Research",

                title: "2025",

                content: `<p>
                Johnson, M., <strong>Wingard, E.M.,</strong> Nelson, C.M., & Hudac, C.M. (2025, April). Do I know you? Influence of adolescent social interactions on brain responses to familiar and AI-generated faces. <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/johnson_sans25.pdf" target="_blank">Presented at the Social & Affective Neuroscience Society annual meeting, Chicago, IL.</a> 
                | <a href="/assets/media/experience/FacePerception_Johnson.pdf" target="_blank"> PDF <i class="fa-solid fa-file-image" alt="image file icon"></i></a>
                </p><br>
                <p>
                Hersey, J., Du Plessis, V., <strong>Wingard, E.M.,</strong> McFadden, J., Nelson, C.M., & Hudac, C.M. (2025, April). Social Quantity Preferences in Adolescence: Investigating the Correlation between the Need to Belong and Decisions in Social Quantity. <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/discoverusc_fortuneteller-ntbs.pdf" target="_blank">Poster at  DiscoverUSC, Columbia, SC.</a>
                | <a href="/assets/media/experience/NTBS_HerseyPlessis.pdf" target="_blank"> PDF <i class="fa-solid fa-file-image" alt="image file icon"></i></a>
                </p>`
            },

            {
                number: 5,

                type: "text",

                label: "Research",

                title: "2024",
                
                content: `
                <p> Nelson, C. M., Johnson, M., <strong>Wingard, E.M.,</strong> & Hudac, C. M. (2024, May). Characterizing friendships and other relationships in autistic adolescents. Talk at The Love Consortium, Chapel Hill, NC. 
                    <a href="/assets/media/experience/CharacterizingFriendships.pdf" target="_blank">PDF <i class="fa-solid fa-file-powerpoint" alt="powerpoint icon"></i></a>
                </p><br>
                <p>
                    McCune, M., Turner, B., Vidal, L., Nelson, C.M., <strong>Wingard, E.M.,</strong> & Hudac, C.M. (2024, April). The Adolescent Brain: Quantifying the Relationship Between Social Awareness and Perception of Upright and Inverted Faces. <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/r15faces_discoversc_poster_finalversion.pdf" target="_blank">Presented at DiscoverUSC, Columbia, SC.</a> <a href="/assets/media/experience/SocialAwareness_McCune.pdf" target="_blank"> PDF <i class="fa-solid fa-file-powerpoint" alt="powerpoint icon"></i></a>
                </p><br>
                <p>
                    Khan, M., Patel, M., Tuppale, B., <strong>Wingard, E.M.,</strong> Nelson, C.M., & Hudac, C.M. (2024, April). The Effect of Sleep Quality as Measured by Couple’s Sleep Performance in Charades. <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/lovebrain_charades_discoversc_poster_finalversion.pdf" target="_blank">Presented at DiscoverUSC.</a> <a href="/assets/media/experience/SleepQuality_Khan.pdf" target="_blank"> PDF <i class="fa-solid fa-file-powerpoint" alt="powerpoint icon"></i></a>
                </p>
                `
            },

            {
                number: 6,

                type: "text",

                label: "Research",

                title: "2024",

                content: `
                <p>
                <strong>Wingard, E.M.,</strong> Cheever, A. (2024). Importance of Inclusion in Science. <a href="https://www.b-radlab.com/happenings/importance-of-inclusion-in-science" target="_blank">B-RAD lab article. <i class="fa-regular fa-file"></i></a> 
                </p><br>
                <p>
                Hersey, J., Morgan, A., Cheever, A., Nelson, C.M., <strong>Wingard, E.M.</strong>, & Hudac, C.M. (2024, April).
                Exploring Nonverbal Communication Differences Among Individuals in Romantic Partnerships: A Neuroscientific Perspective.
                <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/lovebrain_nv_discoverscposter_finalversion.pdf" target="_blank">Award winning poster presented at DiscoverUSC, Columbia, SC.</a> 
                | <a href="/assets/media/experience/LoveBrain_HerseyMorgan.pdf" target="_blank"> PDF <i class="fa-solid fa-file-image" alt="image file icon"></i></a>
                </p><br>
                <p>
                    Johnson, M., <strong>Wingard, E.M.,</strong> Nelson, C.M., & Hudac, C.M. (2024, April). Do I Know You? Brain Responses to Familiar and AI-Generated Faces. <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/sans_size_ch.pdf" target="_blank">Presented at DiscoverUSC, Columbia, SC; Social & Affective Neuroscience Society annual meeting, Toronto, Canada.</a>
                    <a href="/assets/media/experience/FamiliarAIFaces_Johnson.pdf" target="_blank"> PDF <i class="fa-solid fa-file-image" alt="image file icon"></i></a>
                </p>
                `

            },

            {
                number: 7,

                type: "text",

                label: "Research",

                title: "2023",

                content: `
                <p>Wingard, E.M. (2023, April). The Impact of Biases in Facial Recognition Artificial Neural Networks: Towards a More Ethical AI Past, Present, and Future. <a href="/assets/media/experience/QUEST-WebsiteCopy.pdf" target="_blank">Presentation <i class="fa-solid fa-file-powerpoint"></i></a>
                </p><br>
                <p>
                Wingard, E.M. (2023, May). The Impact of Biases in Facial Recognition Artificial Neural Networks. <a href="https://www.illuminatenrhc.com/post/the-impact-of-biases-in-facial-recognition-artificial-neural-networks-by-ezra-wingard" target="_blank">Illuminate NRHC, 5, 25-32.</a>
                | <a href="/assets/media/experience/HonorsThesis_Publication_Website.pdf" target="_blank"> PDF <i class="fa-solid fa-file-lines" alt="document icon"></i></a> | <a href="/assets/media/experience/HonorsThesis-Poster-Graph.pdf" target="_blank">Poster <i class="fa-solid fa-file-image"></i></a> | <a href="https://github.com/ewingard/HonorsThesis" target="_blank">Code <i class="fa-solid fa-laptop-code"></i></a>
                </p><br>
                <p>Wingard, E.M. (2023, April). French Polynesia: Flora and Fauna. Presented at Quest Week, Oswego, NY. <a href="/assets/media/experience/French-Polynesia.pdf" target="_blank">Presentation <i class="fa-solid fa-file-powerpoint"></i></a>
                </p>
                `
            },

            {
                number: 8,

                type: "text",

                label: "Research",

                title: "2021",

                content:`
                <p>
                    Dykas, M.,<strong>Wingard, E.M.</strong> (2021, April). Does Making Narcissists ‘Feel Bad’ Make Them Want to Be Better People? Presented at Quest Week, Oswego, NY.
                    <a href="/assets/media/experience/Narcissism-DykasEMW.png" target="_blank">Poster <i class="fa-solid fa-file-image"></i></a>
                </p>`

            }
        ]
    },

    {
        id: "aphantasia",

        title: "Aphantasia",

        shelf: 1,

        color: "#B12C00",

        accent: "#d0b56d",

        width: 20,

        height: 320,

        rotation: "1.5deg",

        decoration: "bands",

        pages: [
            {
                number: 1,

                label: "Front Matter",

                title: "Table of Contents",

                content: `<p>
                <ul>
                    <li><a href="#aphantasia/ec">Embodied Cognition Capstone Project</a></li>
                    <li><a href="#aphantasia/mr">Mental Rotation fMRI Volunteer Research Project</a></li>
                </ul>
                </p>`
            },

            {
                number: 2,

                label: "Background",

                title: "Aphantasia",

                content: `<p>
                Aphantasia, or the inability to visualize experiences in the mind. Ranging from Aphantasia to Hyperphantasia, 'visual' imagery affected includes the major senses:
                visual, tactile, olfactory, gustatory, and auditory.
                </p>`
            },

            {
                number: 3,

                label: "Background",

                title: "Aphantasia",

                content: `<p>
                Aphantasia is a relatively <a href="https://pubmed.ncbi.nlm.nih.gov/26115582/" target="_blank">newly named</a> condition which describes the lack of mental imagery in the mind.
                It exists on a scale from no mental imagery (aphantasia) to extremely vivid mental imagery (hyperphantasia), which for visual imagery can be quantified through a test called the <a href="https://aphantasia.com/study/vviq" target="_blank">VVIQ</a>, or Vividness of Visual Imagery Questionnaire.
                There is also the <a href="https://pubmed.ncbi.nlm.nih.gov/6082130/" target="_blank">QMI</a>, or Questionnaire of Visual Imagery, which encompasses all mental imagery, not just visual imagery.
                </p><br>
                <p> Within aphantasic individuals (people with aphantasia), there are levels of inability to evoke mental imagery. This spectrum is typically demonstrated as a scale of 1-5, with 1-2 being varying degrees of aphantasia, 3 being "normal", and 4-5 including degrees of hyperphantasia.
                </p>`
            },

            {
                number: 4,

                id: "ec",

                label: "Background",

                title: "Embodied Cognition",

                content: `<p>
                Embodied Cognition is broadly defined as how the body and capacities of an organism (ex. human) shapes cognition. Embodiment can encompass the motor system, perceptual/sensory systems, how the body
                interacts with the environment, and assumptions about the world shaping the organism's function.
                </p><br>
                <p>
                    One example of embodied cognition is cell-phone use: If you have ever considered your phone an extension of yourself 
                    (like how we use our calendar, tasks/notes app, and other apps to offload cognition), this demonstrates a core principle of your phone being a
                    mechanism for <i>embodied cognition</i>.
                </p>`
            },

            {
                number: 5,

                label: "Capstone",

                title: "The Relationship Between Embodied Cognition and Aphantasia",

                content: `<p>
                Embodied Cognition is broadly defined as how the body and capacities of an organism (ex. human) shapes cognition. Embodiment can encompass the motor system, perceptual/sensory systems, how the body
                interacts with the environment, and assumptions about the world shaping the organism's function.
                </p><br>
                <p>
                    One example of embodied cognition is cell-phone use: If you have ever considered your phone an extension of yourself 
                    (like how we use our calendar, tasks/notes app, and other apps to offload cognition), this demonstrates a core principle of your phone being a
                    mechanism for <i>embodied cognition</i>.
                    <a href="/assets/media/experience/Aphantasia-EC-CapstoneSlides.pdf" target="_blank">Presentation <i class="fa-solid fa-file-powerpoint"></i></a> | <a href="/assets/media/experience/RelationshipBtwnAphantasia+EC-CapstonePaper.pdf" target="_blank">Paper 
                        <i class="fa-solid fa-file-lines"></i></a> | <a href="http://cs.oswego.edu/~ewingard/COG468WorkSite/" target="_blank">Capstone Site <i class="fa-solid fa-arrow-up-right-from-square"></i></a>
                </p>`
            },

            {
                number: 6,

                id: "mr",

                label: "Volunteer Research",

                title: "Mental Rotation",

                content: `<p>
                    The study that I worked on with Dr. Theo Rhodes and Dr. Sien Hu at SUNY Oswego sought to answer the questions:
                    <ol>
                        <li>Is there a difference on a mental rotation task in those with aphantasia versus those without aphantasia?</li>
                        <li>How can we use the differences on a mental rotation task in the aphantasic versus non aphantasic population in order to learn more about the mental processes and behaviors associated with the condition?</li>
                    </p>`
            },

            {
                number: 7,

                label: "Volunteer Research",

                title: "Mental Rotation",

                content: `<p>In order to test this, we conducted a preliminary study during 2021 using the <a href="https://www.urmc.rochester.edu/del-monte-neuroscience/ur-cabin/mri.aspx" target="_blank">CABIN 3-T fMRI</a> at the University of Rochester.
                        We sought to understand the neuroanatomical differences between aphantasic and non-aphantasic individuals, as well as cognitive processing for the brains during the mental rotation task.
                        A manuscript for publication is currently in preparation containing the results. Four adults with self-reported aphantasia and six adults without aphantasia participated in this study.
                </p>`
            }

        ]

    },


    {
        id: "AI",

        title: "Bachelor's Thesis",

        shelf: 1,

        color: "#ac812c",

        accent: "#493306",

        width: 80,

        height: 305,

        rotation: "0.5deg",

        decoration: "classic",


        pages: [

            {
                number: "1",

                label: "Background",

                title: "AI Bias",

                content: `
                    <p> Circa 2014, there were a lot of conversations sparked about the potential harms of
                    computer vision and AI uses, especially in government organizations and commercial contexts.
                    </p>
                `
            },


            {
                number: "2",

                label: "Background",

                title: "Thesis Study",

                content: `
                    <p>
                        My thesis work conducted at SUNY Oswego sought to probe how computer vision algorithms
                        may be impacted by diversity of gender modality in the datasets based on training.
                    <br>
                    <br>
                        <a href="/assets/media/experience/HonorsThesis_Publication_Website.pdf" target="_blank">Thesis PDF <i class="fa-solid fa-file-lines"></i></a> | 
                        <a href="/assets/media/experience/HonorsThesis-Poster-Graph.pdf" target="_blank">Poster <i class="fa-solid fa-file-image"></i></a><br>
                        <a href="/assets/media/experience/QUEST-WebsiteCopy.pdf" target="_blank">Presentation <i class="fa-solid fa-file-powerpoint"></i></a> |
                        <a href="https://github.com/ewingard/HonorsThesis" target="_blank">Code <i class="fa-solid fa-laptop-code"></i></a>
                    </p>
                `
            },


            {
                number: "3",

                label: "Introduction",

                title: "AI Bias & Facial Recognition",

                content: `
                    <p> In the field of artificial intelligence, the topic of neural network prejudice and bias is becoming more well-known by the day.
                    More instances of unethical AI practices have been documented by the <a href="https://www.aiaaic.org/aiaaic-repository" target="_blank">AIAAIC database</a>, with instances branching outside of the scope of this project.</a>
                    </p>
                    <p> Facial recognition software (commercial use or not) can be deeply flawed in accuracy and equity depending on gender and racial features.
                    Some studies show that facial recognition and automatic gender recognition (AGR) technology’s accuracy rates are significantly worse on <a href="https://www.media.mit.edu/projects/gender-shades/overview/" target="_blank">Black women</a> and <a href="https://www.morgan-klaus.com/pdfs/pubs/Scheuerman-CSCW2019-HowComputersSeeGender.pdf" target="_blank"> transgender people.
                    </p>
                `
            },

            {
                number: "4",

                label: "Introduction",

                title: "Terminology",

                content: `
                <p><ul>
                <li><i>Gender Modality</i>: Adherence (or not) between gender identity and sex assigned at birth. <strong>Terms used:</strong></li>
                    <ul>
                        <li>Transgender</li>
                        <li>Cisgender</li>
                    </ul>
                <li><i>Gender Identity</i>: One's personal sense of gender. May or may not correspond with <i>gender modality</i>. <strong>Terms used:</strong>
                    <ul>
                        <li>Man</li>
                        <li>Woman</li>
                    </ul>
                <li><i>Convolutional Neural Network</i>: a neural network using the mathematical process of <i>convolution</i> to process and predict data. Good for
                <i>computer vision</i> data.</li>
                <li><i>Computer Vision</i>: processing and extraction of digital images.</li>
                </ul>
                </p>`
            },

            {
                number: "5",

                label: "Methodology",

                title: "Dataset Creation",

                content: `
                    <p> Using the <a href="https://github.com/instaloader/instaloader" target="_blank">Instaloader API  <i class="fa-solid fa-arrow-up-right-from-square"></i></a>, I created two novel datasets based on gender modality.
                    One dataset had transgender people's faces, and the other had cisgender people's faces. Due to limitations, only cisgender faces were balanced based on race. Datasets were balanced between men and women's faces.
                    </p>
                `
            },

            {
                number: "6",

                label: "Methodology",

                title: "Model Testing",

                content: `
                    <p> After the datasets were created, I tested them on two pretrained Convolutional Neural Network (CNN) models. One model (FairFace) was balanced on racial categories;
                    the other (IRNv1) made no claims on racial balancing. Both transgender and cisgender faces were tested and compared for accuracy.
                    </p>
                `
            },
            
            {
                number: "7",

                label: "Results",

                title: "Overall Results",

                content: `
                <p>Women (regardless of gender modality) were more likely to be classified correctly compared to men, with one exception in IRNv1 model predictions.
                Gender modality had the largest effect; the interaction between gender modality and identity had the smallest effect on accuracy.
                </p>
                `
            },

            {
                number: "8",

                label: "Results",

                title: "Overall Accuracy per Model",

                content: `
                    <div class="project-chart-container">
                        <canvas
                            id="honors-thesis"
                            class="project-chart"
                            data-chart="honors-thesis"
                            aria-label="Honors thesis accuracy results chart">
                        </canvas>
                    </div>
                `
            },

                        {
                number: "9",

                label: "Results",

                title: "FairFace Results",

                content: `
                    <p>
                        FairFace, the model trained on balanced data, did substantially better on accuracy
                        rates overall than the unbalanced model (IRNv1). Using a balanced dataset may help
                        alleviate model bias.
                    </p>

                    <div class="project-chart-container" id="ff-chart">
                        <canvas
                            class="project-chart"
                            data-chart="fairface-results"
                            aria-label="FairFace accuracy results chart">
                        </canvas>
                    </div>
                `
            },

            {
                number: "10",

                label: "Results",

                title: "IRNv1 Results",

                content: `
                    <p>
                        The IRNv1 model performed worse overall, across all conditions.
                        This model also had the only accuracy rates that were worse than chance,
                        on transgender men's faces (gender modality x gender identity).
                    </p>

                    <div class="project-chart-container" id="irnv1-chart">
                        <canvas
                            class="project-chart"
                            data-chart="irnv1-results"
                            aria-label="IRNv1 accuracy results chart">
                        </canvas>
                    </div>
                `
            },

            {
                number: "11",

                label: "Conclusion",

                title: "Final Takeaways",

                content: `
                <p>Using balanced datasets can help mitigate model bias and increase accuracy rates on diverse faces. 
                We should include a masculine/feminine gender spectrum to include non-binary people in future gender evaluations.
                We should consider the impacts of AGR or facial recognition on transgender populations, given poor accuracy rates.
                </p>
                `
            },

            {
                number: "12",

                label: "Further Information",

                title: "Data Privacy Notice",

                content: `
                <p> The datasets scraped during this project will not be shared due to privacy reasons. Transgender people are an at-risk group due to political persecution. There are ethical concerns about
                datasets on transgender individuals being made public. The full methodology is available in my <a href="/assets/media/experience/HonorsThesis_Publication_Website.pdf" target="_blank">thesis</a> for dataset replication.
                </p>
                <p>Results from my thesis (<i>overall accuracy, model-specific results</i>) and R code are available on <a href="https://github.com/ewingard/HonorsThesis/tree/f4507b5205a19ccb8a717372d3aefb9ccb4a8f7f/RFiles" target="_blank">GitHub <i class="fa-solid fa-laptop-code"></i></a>
                </p>
                `
            },

            {
                number: "13",

                label: "Further Information",

                title: "Further Readings and Resources",

                content: `
                <p><ul>
                <li><a href="https://www.aiaaic.org/aiaaic-repository/ai-algorithmic-and-automation-incidents/hrt-transgender-dataset" target="_blank">HRT Transgender Dataset <i class="fa-solid fa-arrow-up-right-from-square"></i></a></li>
                <li><a href="https://cmci.colorado.edu/idlab/assets/bibliography/pdf/Scheuerman2021-bigdata-autoessentalization.pdf" target="_blank">Auto-essentialization: Gender in automated facial analysis as extended colonial project <i class="fa-solid fa-arrow-up-right-from-square"></i></a></li>
                </ul></p>
                `
            }
        ]
    },

    // {
    //     id: "clinpsych",

    //     title: "Childhood Maltreatment",

    //     shelf: 1,

    //     color: "#134225",
        
    //     accent: "#d4b86a",

    //     width: 30,

    //     height: 230,

    //     rotation: "-0.3deg",

    //     decoration: "ornament",

    //     pages: [
    //         {
    //             number: 1,

    //             label: "Background",

    //             title: "General Overview",

    //             content: `<p>As of July 2023, I have been volunteering with Dr. <a href="https://sc.edu/study/colleges_schools/artsandsciences/psychology/our_people/directory/brown_michelle.php" target="_blank">Michelle Brown</a>, the (PI of <a href="https://starr-lab.com/" target="_blank">STARR Lab</a>) at the University of South Carolina.
    //             I am assisting with the publication process from manuscript preparation, results refining, and miscellaneous processes to speed along the publication process.
    //             These two papers (in prep., 2024) focus on childhood maltreatment using two prospective longitudinal studies, known as the Female Adolescent Developmental Survey (FADS) and the Longitudinal Studies of Childhood Adolescent Neglect (LONGSCAN).
    //             </p>
    //             <p> Friendships and social connections are a major part of adolescence. In this project, Dr. Michelle Brown and co-authors sought to look at potential effects of how friendships may moderate the impact of childhood maltreatment in adolescent populations. 
    //             </p>`
    //         },

    //         {
    //             number: 2,

    //             label: "Updates",

    //             title: "Publications",

    //             content: `<p>As of November, 2024 there are two papers in preparation to look at two major datasets from prospective longitudinal studies (<a href="https://publications.aap.org/pediatrics/article-abstract/131/2/e510/31865/Association-of-Maltreatment-With-High-Risk?redirectedFrom=fulltext" target="_blank">FADS</a> and <a href="https://www.sciencedirect.com/science/article/abs/pii/S0145213420304518" target="_blank">LONGSCAN</a>).
    //             </p>
    //             <p> In February 2026, the first manuscript on the FADS dataset was submitted for publication at the <i>Journal of Research on Adolescence</i>. The submission was rejected in June 2026.
    //             </p>`
    //         }
    //     ]

    // },

    {
        id: "eeg",

        title: "EEG",

        shelf: 1,

        color: "#134225",

        accent: "#d4b86a",

        width: 50,

        height: 290,

        decoration: "lines",

        pages: [
            {
                number: 1,

                label: "Background",

                title: "What is EEG?",

                content: `<p>Electroencephalography (EEG) is a neuroimaging method to record the electrical activity (signals) coming from the brain.<br>
                    The B-RAD Lab uses a special type of <a href="https://www.b-radlab.com/what-is-eeg.html" target="_blank">EEG</a> Net that is more flexible than a Gel net. This specific EEG Net is used to better accomodate our participants.
                    This includes participants such as:
                        <ul>
                            <li>People with various hair types and textures, including <a href="https://www.sciencenews.org/article/electrodes-brain-waves-eeg-black-african-american-natural-hair" target="_blank">Afro-Textured hair</a>, <a href="https://www.youtube.com/watch?v=vG3y0mwA3_g" target="_blank">Protective Styles</a>, and <a href="https://onlinelibrary.wiley.com/doi/pdf/10.1111/psyp.14499" target="_blank">Curly/Coily Hair Types</a></li>
                            <li>People who are historically <a href="https://www.nature.com/articles/s41593-022-01046-0" target="_blank">underrepresented</a> in <a href="https://www.nature.com/articles/s41539-024-00240-y" target="_blank">STEM</a> and <a href="https://link.springer.com/article/10.1007/s42761-021-00050-0" target="_blank">research</a></li>
                            <li>Autistic participants and individuals with sensory sensitivities</li>    
                </ul></p>`
            },

            {
                number: 2,

                label: "Programming",

                title: "Task Creation",

                content: `<p>
                    For tasks in the B-RAD Lab, we used <a href="https://pstnet.com/products/e-prime/" target="blank">E-Prime</a>, a behavioral research software used to present stimuli during tasks. We used E-Prime for all of our
                    tasks while participants participated.</p><br>
                <p>
                    Depending on the study, participants would be actively or passively viewing a screen,
                    making decisions, pressing buttons, or playing games. Some tasks required moderate coding in E-Basic, a programming
                    script similar to Visual Basic (VBA).
                </p>`
            },

            {
                number: 3,

                label: "Research Project",

                title: "Social Connection and Well-Being (SCWB) Study",

                content: `<p>
                This study is an NIH R01-funded research project (PI: Caitlin Hudac, <a href="https://www.b-radlab.com/" target="_blank">B-RAD Lab</a>) focusing on adolescents.
                The main research questions:
                <ol>
                    <li>How does the reciprocity social connection and well-being change in the short-term (daily)?</li>
                    <li>How does the reciprocity of social connection and well-being change in the longer-term (months - 1 year)</li>
                    <li>How do behaviors and neurobiological markers link the associations between social connection and well-being?</li>
                </ol>
                </p>`
            },

            {
                number: 4,

                label: "Research Project",

                title: "SCWB Study",

                content: `<p>
                    The study used a longitudinal structure, meaning tasks were completed over time. For this study,
                    three main tasks were completed across a year. The first and last task were study visits, where
                    adolescent participants would come in-person to the B-RAD lab and wear an EEG net,
                    complete 6 tasks, and complete some surveys. Parents also participated by completing survey measures.</p>
                <p>
                    Tasks aimed to measure different domains of social connection, including social quantity, social quality,
                    need (to belong, to have social experiences), and well-being.
                </p><br>
                <p>
                    After the first visit, participants were tasked with completing daily surveys across two weeks. They also had a
                    six-month follow-up of survey measures after their first visit.
                </p>`
            },

            {
                number: 5,

                label: "Research Project",

                title: "SCWB Study",

                content: `<p>
                    For SCWB, I created the code for two tasks and refined/redesigned
                    three tasks that were used in the task battery using E-Basic. There were five total tasks that participants would complete in the first and last visit:<br>
                        <ol>
                            <li>The FaceFamAI Task (<a href="/assets/media/experience/FamiliarAIFaces_Johnson.pdf" target="_blank">1st Poster <i class="fa-solid fa-file-image" alt="image file icon"></i></a> | <a href="/assets/media/experience/FacePerception_Johnson.pdf" target="_blank">2nd Poster <i class="fa-solid fa-file-image" alt="image file icon"></i></a>, <a href="/assets/media/experience/FamiliarFaces_Nelson" target="_blank">3rd Poster <i class="fa-solid fa-file-image" alt="image file icon"></i></a>) on Social Quality</li>
                            <li>The Fortune Teller Task (<a href="/assets/media/experience/Wingard_SANS_Final.pdf" target="_blank">Poster <i class="fa-solid fa-file-image" alt="image file icon"></i></a>) on Social Quantity</li>
                            <li>The SCWB Think Task on Need</li>
                                <ul>
                                    <li>This task was counterbalanced and repeated twice, for positive and negative prompts</li>
                                </ul>
                            <li>The LRPics Task (<a href="https://www.sciencedirect.com/science/article/pii/S1878929325001021" target="_blank">Paper <i class="fa-solid fa-file-lines"></i></a>)</li>
                            <li>The SBGazeMot (Social Behavioral Gaze Motion) Task on Social Function</li>
                        </ol>
                </p>`
            },

            {
                number: 6,

                label: "SCWB",

                title: "Presentations",

                content: `
                <p>In April 2025, I was able to attend the international <a href="https://socialaffectiveneuro.org/" target="_blank">Social Affective Neuroscience Society</a> conference and present on preliminary results from the <a href="/assets/media/experience/Wingard_SANS_Final.pdf" target="_blank"> FortuneTeller Task</a> for the Social Connection and Well-Being Study. You can find a quiz that I created modeled after said task <a href="/projects/fortune-teller/fortuneteller.html" target="_blank">here</a> to see what your fortune may be!
                </p>
                <p>Our undergraduate interns also completed two posters in April using preliminary data from this task, relating to <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/discoverusc_fortuneteller-ntbs.pdf" target="_blank">Social Motivation</a> and <a href="https://www.b-radlab.com/uploads/1/4/2/0/142020983/discoverusc_fortuneteller-anxiety.pdf" target="_blank">Anxiety</a>.
                <p>I also mentored other undergraduates on their research posters for previous projects. For a full list of presentations from my time with the Brain Research Across Development Lab,
                visit my <a href="#publications" target="_blank">Publications</a> book.
                </p>`

            },

            {
                number: 7,

                label: "B-RAD Lab",

                title: "Lab Role",

                content: `<p>I joined the Brain Research Across Development (<a href="https://www.b-radlab.com/" target="_blank">B-RAD</a>) Lab in February of 2024. Between then and July 2025, I was a Research Assistant for the SCWB Study, as well as roles including (but not limited to):
                <ul>
                    <li>Lending assistance with the <a href="https://www.b-radlab.com/bbad-study.html" target="_blank">BBAD</a>, <a href="https://www.b-radlab.com/autfriends.html" target="_blank">Autistic Friendships</a>, <a href="https://www.b-radlab.com/tbd-study.html" target="_blank">Teen Brain Decision</a> and <a href="https://www.b-radlab.com/mind-matters.html" target="_blank">Mind Matters</a> Studies</li>
                    <li>Collaborations with the <a href="https://starr-lab.com/summer-camp" target="_blank">STARR Lab</a> to host a psychology research summer camp</li>
                    <li>Standing in as co-lab manager and mentoring <strong>20+</strong> interns across 1.5 years</li>
                    <li>Co-Author on <a href="https://www.b-radlab.com/posters.html" target="_blank">10</a> posters</li>
                    <li>Co-Authored an article on inclusive neuroscience practices for gender diversity.</li>
                    <!--<li>Co-Author and first author in XX <a href="https://www.b-radlab.com/publications.html" target="_blank">publications</a></li>-->
                </ul></p>`
            },

            {
                number: 8,

                label: "B-RAD Lab",

                title: "Lab Impact",

                content: `<p>
                    The code that I created for SCWB was later used and refined for other novel tasks, including in the Teen brain Decision Study and the MindMatters Study.
                    <strong>In total:</strong>
                    <ul>
                        <li>Recruited <strong>56</strong> adolescents and <strong>20+</strong> adults for the SCWB study, surpassing the halfway mark for desired recruitment.</li>
                        <li>Ran <strong>300+</strong> EEG-based sessions, <strong>20</strong> EEG summer camp sessions, <strong>7</strong> survey measure summer camp sessions.</li>
                        <li>Created <strong>6</strong> databases in REDCap, containing over <strong>50</strong> individual measures.</li>
                        <li>Completed data entry for <strong>200+</strong> participants in REDCap and Excel.</li>
                        <li>Developed <strong>3</strong> Excel-based tracking systems for participant & administrative information</li>
                </p>`
            }
        ]
    },


    {
        id: "research",

        title: "Research",

        shelf: 1,

        color: "#195762",

        accent: "#d4b86a",

        width: 80,

        height: 330,

        rotation: "-0.5deg",

        decoration: "panel",


        pages: [

            {
                number: 1,

                label: "Interests",

                title: "Previous Research Interests",

                content: `
                    <p>
                        My previous research interests included:
                        <ul>
                            <li>Dopamine's role in the mesolimbic pathway</li>
                            <li>Visual, auditory, and sensory representations in the mind (aphantasia)</li>
                            <li>Representations of gender in the mind, especially in transgender and non-binary individuals</li>
                            <li>Motor movements and procedural memory in dementia/Alzheimer's</li>
                            <li>Artificial neural networks, gender identity, and gender modality (topic researched for my <a href="#AI" target="_blank">Bachelor's thesis</a></li>
                            <li>The impacts of Capitalist society on mental health</li>
                            <li>Mental correlates of cult mentality and conspiracy theories</li>
                        </ul>
                    </p>
                `
            },

            {
                number: 2,

                label: "Interests",

                title: "Current Research Interests",

                content: `
                    <p>
                       Since shifting towards a cultural heritage/Public History career, 
                       my research interests have since shifted away from psychology:
                        <ul>
                            <li>Phrenology, physiognomy, and quackery in the Antebellum era</li>
                            <ul>
                                <li><a href="#masters" target="_blank">Master's thesis</a>: Physiognomy/phrenology in the Antebellum south on enslaved and freed people</li>
                            </ul>
                            <li>Knowledge and safety in queer internet spaces in the 1990s</li>
                            <li>The color blue in West African and Gullah Geechee spirituality</li>
                            <li>Parallels between Jewish and West African folk medicine</li>
                            <ul>
                                <li>Changes in traditional Jewish folk medicine after immigration to the Lowcountry</li>
                            </ul>
                     </p>
                `
            },

            {
                number: 3,

                label: "Current Work",

                title: "Master's Thesis",

                content: `<p>
                <strong>THIS PROJECT IS CURRENTLY UNDERWAY</strong></p><br>
                <p>As a Master's candidate in Public History at 
                the <a href="https://charleston.edu/academics/programs/graduate-studies/history.php" target="_blank">College of Charleston</a>,
                I will be completing a thesis and an exhibit.</p><br>
                <p>
                My thesis topic is on phrenology and physiognomy, two outdated medical practices that used measurements of bumps on the skull
                or physical features (respectively) to predict mental traits. In my thesis, I will investigate the use of these practices on enslaved populations
                and freedpeople in the Antebellum South, specifically the Lowcountry.
                </p><br>
                <p><a href="#masters" target="_blank">More information on my master's thesis.</a>
                </p>`

            },

            {
                number: 4,

                label: "Previous Work",

                title: "Electroencephalography (EEG) Research",
                
                content: `<p>From 2024-2025, I worked under Caitlin Hudac at the Brain Research Across Development Laboratory
                at the University of South Carolina. There, I worked on a neuroscience research project called the
                Social Connection and Well-Being (SCWB) Study.</p><br>
                <p>For SCWB, I recuited 56 adolescents to complete a longitudinal study where they completed tasks wearing an
                EEG net, filled out psychological measures in-person, and completed online surveys. I built 2 tasks from scratch,
                and updated/redesigned 3 tasks for the EEG battery in E-Prime using E-Basic script. 
                </p>
                <br>
                <p><a href="#eeg" target="_blank">More information on SCWB and other projects from B-RAD.</a>
                `
            },

            {
                number: 5,

                label: "Previous Work",

                title: "Research Summer Camps",

                content:`<p>
                    At the B-RAD Lab, we also ran two summer camps to collect data.</p>
                    <p><strong>ROOSTER TALES</strong><br>
                    Young autistic adolescents ages 10-14 were invited to take part in a one-week theater-based 
                    summer camp tailored to autistic children. On the first and last days of camp, participants and their parents
                    completed survey measures to determine feelings of belonging, mental health symptomology, and creativity.
                    Measures were completed again in a follow-up, online.</p>
                <p><strong>B-RAD AND STARR LAB SUMMER CAMPS</strong><br>
                    In partnership with the STARR Lab, we completed 6 weeks of summer camps to boost study enrollment
                    and provide information on psychology careers. Participants completed the first in-person visit for the SCWB visit at camp.
                </p>`
            },

            {
                number: 6,

                label: "Research Adjacent",

                title: "Research Advising",

                content: `<p>
                <strong>TRANSGENDER ADVISORY BOARD</strong><br>
                    While working at the University of South Carolina, I was able to serve on an Advisory Board for Rhys
                    Dreeszen-Bowman, a Ph.D. Candidate in Library and Information Sciences. As an advisory board member, I reviewed
                    interview questions, assisted with topic directions, created a community resource, and helped recruit participants.
                    <a href="#tadvb" target="_blank">More on the trans advisory board.</a>
                </p>
                <p>
                <strong>THESIS ADVISEE</strong><br>
                    While attending the 2024 Carolina Autism and Neurodevelopment Center Annual Retreat, I met Miranda Foster,
                    a Ph.D. Candidate in Clinical-Community Psychology at the University of South Carolina. We discussed the importance
                    of using inclusive language for transgender and gender diverse participants. I later advised her on specific language
                    and reviewing her thesis measures.
                </p>`
            },

            {

                number: 7,

                label: "Research Adjacent",

                title: "Research Judging",

                content: `<p>
                    I have served as a volunteer judge for elementary, middle school, high school, and undergraduate student researchers.</p><br>
                    <p><strong>COLUMBIA, SOUTH CAROLINA</strong><br>
                    While working at the University of South Carolina, I was able to judge poster presentations and talks from middle school and
                    high school students for SC Junior Science and Humanities Symposium (JSHS), University of South Carolina Region II Science and Engineering Fair.
                    </p><br>
                    <p>I also served as a volunteer judge at DiscoverUSC in 2024 for college students.
                </p>`

            },

            {

            number: 8,

            label: "Research Adjacent",

            title: "Research Mentorship",

            content: `<p>
                <strong>CHARLESTON, SOUTH CAROLINA</strong><br>
                In 2026, I served as a Digital Research Mentor for the Buist Scholars school through the LOCAL initiative, a project
                that matches local universities and schools to benefit Charleston school education. There, I mentored 5th graders on their
                research projects and judged poster presentations at a symposium.
                </p>`
            },

            {
                number: 9,

                label: "Previous Work",

                title: "Clinical Research Volunteering",

                content: `<p>
                    Before I started working for the Brain research Across Development Lab, I first started volunteering 
                    with Michelle Brown on a research project. I assisted with manuscript preparation for her K99
                    research on the moderating effects of friendship in adolescents who have experienced childhood maltreatment.
                    We collaborated to prepare a manuscript for the Female Adolescent Development Survey (FADS),
                    with plans to prepare another manuscript on the Longitudinal Studies of of Childhood Neglect (LONGSCAN Dataset).</p>
                    <br><p> We submitted the first manuscript on the FADS dataset in February 2026, and it was rejected in June 2026.
                </p>`

            },

            {
                number: 10,

                label: "Previous Work",

                title: "Honors Thesis",

                content: `
                    <p>
                        To fulfill requirements for the honors college, I completed my bachelor's thesis on
                        facial recognition software and how it can impact people based on automatic gender recognition.</p>
                    <p>
                        For this project, I created two novel datasets on cisgender and transgender faces,
                        using them to compare two neural network algorithms' accuracy. Accuracy rates were calculated from people's
                        self-identified gender labels.
                    </p>
                    <p>
                        I presented my findings at two conferences, the Northeast Regional Honors Conference (NRHC) in Pittsburgh, PA,
                        and Quest Week at SUNY Oswego. I also published my findings in the Northeast Regional Honors Conference (NRHC) journal.

                    </p>
                    <p><a href="#AI" target="_blank">More information on my bachelor's thesis.</a>
                    </p>
                `
            },

            {
                number: 11,

                label: "Previous Work",

                title: "Data Collection – JKLab",

                content: `
                <p>
                    As a member of John K. Lindstedt's Lab (JKLab) at SUNY Oswego, I assisted with a Master's student project on
                    spatial audio in digital environments.
                </p>
                <p>
                    For this project, me, Lindstedt, and the graduate student recorded 10 stimuli each using Audacity.
                    These audio files were then manipulated in a JavaScript-based program to mimic 3D spatial audio.
                    I also assisted with participant recruitment through SONA Systems and running sessions for data collection.
                </p>`
            },

            {
                number: 12,

                label: "Previous Work",

                title: "Cognitive Neuroscience Lab",

                content: `<p>
                        At SUNY Oswego, I was also a member of the Cognitive Neuroscience Lab, co-led by Sien Hu and Theo Rhodes.
                        The main project of the Cognitive Neuroscience Lab at the time was using a mental rotation task for participants
                        with or without aphantasia in an fMRI machine located at the University of Rochester.
                    </p><br>
                    <p>
                        I completed a training on fMRI safety and earned a certification to use UofR's fMRI machine
                        for data collection. I also worked with other lab members to create a MATLAB-based script to analyze behavioral
                        fMRI data on reaction time dynamics between and within groups.</p><br>
                    <p><a href="#aphantasia" target="_blank">More information on my aphantasia research.</a>
                </p>`
            },

            {
                number: 13,

                label: "Previous Work",

                title: "Relationships Across Development Lab",

                content: `<p>
                    The first research lab that I joined was the Relationships Across Development Lab led by Matthew
                    Dykas. The project I assisted with used deception methods so that we could gauge the real reactions
                    of college-aged students on how they felt about and remembered a hurtful situation from their past.</p>
                    <p>In 2020, I presented on a subsample of the data to avoid contamination of the broader study, relating
                    narcissistic traits with defensive feedback seeking reactions.</p><br>
                    <p><a href="/assets/media/experience/Narcissism-DykasEMW.png" target="_blank">Poster <i class="fa-solid fa-file-image"></i></a>
                </p>`
            }

        ]
    },

    {
        id: "art",
        
        title: "Art Camp",

        shelf: 1,

        color: "#133458",

        accent: "#d0b56d",

        width: 32,

        height: 285,

        rotation: "-1.55deg",

        decoration: "classic",

        pages: [
            { 
                number: 1,

                label: "Background",

                title: "Lesson Planning",

                content: ` <p>
                    The Creative Writing and Art Camp hosted by the <a href="http://www.newbethelfoundation.org/board-members/" target="_blank">New Bethel Foundation</a> was held from July 22 to July 25th, 2024
                    and focused on providing an enriching art education and outlet for local youth during the summer.
                </p><br>
                <p>
                    Educational topics covered included:<br>
                     <ol>
                            <li><a href="/projects/media/experience/Shading-Values.pdf" target="_blank">Shading and Values</a></li>
                            <li><a href="/projects/media/experience/Textures-Patterns.pdf" target="_blank">Textures and Patterns</a></li>
                            <li><a href="/projects/media/experience/ColorTheory.pdf" target="_blank">Color Theory</a></li>
                            <li>Composition and Project Drafting</li>
                    </ol>
                </p>
                <p>
                The art camp lasted for one week and students completed worksheets on shading and values, textures and patterns,
                color theory, and composition.</p>`
            },

            {
                number: 2,

                label: "Output",

                title: "Art Gallery",

                content: `
                <p>Students created multiple paintings on their worksheets and
                also completed 2 structured assignments with paints on color theory and composition. Throughout the camp,
                they were also allowed to complete various mini art projects as they wanted, to provide a creative outlet with
                the ability to ask questions to me and my co-instructor.</p>
                <br>
                <p>I have around 50 works of art on display in an art gallery, where you can scroll through and view samples of artwork
                created either through assignments or personal creativity.</p><br>
                <p><a href="art-camp/artcamp.html">View the Art Gallery <i class="fa-solid fa-file-lines"></i></a></p>`

            }
        ]

    },

    {
        id: "fr",

        title: "French",

        shelf: 1,

        color: "#2a1244",

        accent: "#d0b56d",

        width: 25,

        height: 200,

        rotation: "-3.3deg",

        decoration: "bands",

        pages: [
            {
                number: 1,

                label: "French Polynesia: Flora and Fauna",

                title: "La Polynesie Francaise: La Faune et la Flore",

                content: `<p>
                    For my Advanced French course, we reviewed different places that were colonized by France across the globe.
                    Each person in class presented on a different area, with others including Haiti and Senegal. My presentation was on French Polynesia,
                    an island close to Australia. I chose to present on the flora and fauna native to the islands. These presentations
                    were later shared at the French Forum, part of Quest Week, a symposium held by SUNY Oswego to showcase student works.
                </p><br>
                <p>
                    <a href="/assets/media/experience/Polynesie-Francaise.pdf" target="_blank">French Version <i class="fa-solid fa-file-image"></i></a><br><br>
                    <a href="/assets/media/experience/French-Polynesia.pdf" target="_blank">English Version <i class="fa-solid fa-file-image"></i></a>
                    </p>`
                    
            },

            {
                number: 2,

                label: "The AIDS Crisis",

                title: "Le Crise du Sida",

                content: `<p>
                    Another presentation that was completed for my Advanced French course was on the AIDS Crisis. I used
                    previous knowledge of the AIDS Crisis from my time as a Peer Specialist at Oswego County Opportunities
                    to create a presentation completely in French on the Crisis, a background on the virus, and impacts
                    that the Crisis had on communities in the 80s.
                </p>
                <p>
                <a href="/assets/media/experience/Crise-SIDA-80s.pdf" target="_blank">French Version <i class="fa-solid fa-file-image"></i></a>
                </p>`
            },

            {
                number: 3,

                label: "The Middle Ages",

                title: "Les Femmes du Moyen Âge",

                content:`
                <p> For my French class on the Middle Ages to the 18th Century, we discussed important historical figures. I created various presentations
                and materials on French historical figures, including Christine of Pizan, Catherine of the Seine, and Hildegard of Bingen.
                </p><br>
                <p><a href="/assets/media/experience/FemmesDuMoyenAge-EzraWingard.pdf" target="_blank">French Blurb <i class="fa-solid fa-file-image"></i></a><br><br>
                   <a href="/assets/media/experience/FdMoyenAge-Expose-EW.pdf" target="_blank">French Presentation <i class="fa-solid fa-file-powerpoint"></i></a>
                </p>`
            }
        ]
    },

    {
        id: "tadvb",

        title: "Trans Advisory Board",

        shelf: 1,

        color: "#612D53",

        accent: "#d6ad57",

        width: 30,

        height: 250,

        decoration: "ornament",

        pages: [
            {
                number: 1,

                label: "Background",

                title: "Transgender Advisory Board",

                content: `<p>
                    In collaboration with a Ph.D. Candidate at the University of South Carolina and other advisory board members, I
                    attended meetings to review interview questions and promote a more ethical, descriptive methodology used for their research.
                </p>`
            },

            {
                number: 2,

                label: "Background",

                title: "Resource",

                content: `<p>
                Later, we collaborated with the Harriet Hancock Center to provide an online/social media-based resource that provided guidance and information
                on navigating legal, social, and transitioning support in South Carolina.<br>
                <br>
                <a href="https://github.com/ewingard/tadv_scmap" target="_blank">Code Mockup <i class="fa-solid fa-laptop-code"></i></a>
                </p>`
            }
        ]

    },

    {
        id: "",

        title: "Graduate Historical Society",

        shelf: 1,

        color: "#853953",

        accent: "#d0b56d",

        decoration: "ornament",

        rotation: "1deg",

        width: 35,

        height: 273,

        decoration: "lines",

         pages: [

           {
            number: 1,

                label: "Background",

                title: "What is the Graduate Historical Society?",

                content: `<p>
                The Graduate Historical Society (GHS) is primarily a student-led organization that hosts events and gatherings, as well as formal and informal avenues of support for current graduate students.
                In the past, the GHS has hosted academic talks among CofC faculty, organized social gatherings, and partnered with faculty to assist students in career readiness,
                PhD applications, and other professional oriented events.
                </p>`
            },

            {
                number: 2,

                label: "Background",

                title: "Temporary Pause on Operations",

                content: `<p>
                The Graduate Historical Society was temporarily suspended as a student-led organization, with operations and oversight paused for over 3 years. As part of the Graduate Historical Society
                Leadership Team, I was one of 9 re-founding members who resurrected the Society.</p>`    
            },

            {
                number: 3,

                label: "Background",

                title: "Leadership and Power Structures",

                content:
                `<p> During the resurrection process, we created a leadership hierarchy with two main silos for the GHS to operate within: Academic History and Public History.
                Any formal events within the realms of <i>experiential learning</i> and <i>professional development</i> may relate to academic or public history,
                with "steering committees" dedicated to each flavor of history. Each silo (Academic/Public History) has a "president," "vice president," and two secretaries to help govern and plan events.</p><br/>
                <p>My formal role within the GHS is the Secretary of Public History, although the reality is that I tend to complete tasks for whatever the GHS needs.
                </p>`
           },

           {
            number: 4,

                label: "Tasks",

                title: "Events and Ideation",

                content: `<p>
                    The Graduate Historical Society was reinstated in the Fall 2026 semester, during which we held 3 events:
                    <ul>
                    <li><i>Experiential learning</i>: Interpretive Tour at the Charleston Museum</li>
                    <li><i>Social</i>: Happy Hour/informal social at Tommy Condon's in Charleston</li>
                    <li><i>Social</i>: Movie Night held on campus</i></li></ul>
                </p>`
           },

           {
            number: 5,

            label: "Tasks",

            title: "Event Statistics",

            content: `<p>I coordinated and engaged in outreach, ideation, and statistics tracking for all three events in the Fall 2026 semester. Statistics tracked per meeting include:</p>
                <ul>
                    <li>Number of attendees</li>
                    <li>On/off campus</li>
                    <li>Was the event funded with Dean's Discretionary Funds? If so, how much?</li>
                </ul>
                <p>Statistics are tracked to provide actionable insights for more desirable events and to watch for trends (is the Spring semester more attended than the Fall? Do people prefer
                on campus events more than off campus? Is there a best time to hold events? How much money have we been able to procure from Dean's Discretionary funds for experiential learning events?)</p>`
           },

           {
            number: 6,

            label: "Tasks",

            title: "SharePoint and Society Organization",

            content: `<p>
                For each GHS meeting that is held, I take extensive meeting minutes notes and send a copy to all GHS members (in attendance or not) to summarize the meeting.
                </p>
                <p>To keep the Society organized, I created a SharePoint website to manage the meeting minutes documents. Additionally, I created <strong>2</strong> subpages on the site
                with resources (e.g., internships) to provide to any student in the History graduate program, as well as undergraduates who may be interested in attending the program at CofC.
            </p>`
           }

         ]

    },

    {
        id: "",

        title: "HiTOP",

        color: "#8a475c",

        accent: "#d0b56d",

        decoration: "panel",

        rotation: "-.5deg",

        width: 25,

        height: 200,

        pages: [
            {
                number: 1,

                label: "Background",

                title: "What is HiTOP?",

                content: `<p>
                The Hierarchical Taxonomy of Psychopathology, or, <a href="https://www.hitop-system.org/" target="_blank">HiTOP</a> is an alternative classification system for psychopathology and mental health conditions.
                Thought of as somewhat of an alternative to the DSM (due to organizational differences), HiTOP has restructured some of the ways that psychopathology is organized in Western medicine.
                HiTOP uses and builds upon pre-existing data and literature about psychopatology and mental health, and seeks to bring greater clarity and organization to the classification systems already in place.
                </p>
                <p><a href="/assets/media/HiTOP_APA.pdf" target="_blank">Learn more about HiTOP <i class="fa-solid fa-file-lines"></i></p>`
            }
        ]
    }

];


/*
=====================================================
CHARTS
=====================================================
*/

/*
    Prevents the same canvas from being initialized
    more than once.
*/
function isChartInitialized(canvas) {

    return canvas.dataset.chartInitialized === "true";

}


/*
    Mark a canvas as initialized.
*/
function markChartInitialized(canvas) {

    canvas.dataset.chartInitialized = "true";

}


/*
=====================================================
LOAD HONORS THESIS CSV
=====================================================

All three charts use the same CSV.

Expected format:

model,testSet,genderID,accuracy

FF,cis,man,87.5
FF,trans,man,65.2
FF,cis,woman,91.4
FF,trans,woman,82.1
IRNv1,cis,man,72.3
...
=====================================================
*/

async function loadHonorsThesisData() {

    let response;

    try {

        response = await fetch(
            "/assets/media/accuracy.csv",
            {
                cache: "no-cache"
            }
        );

    } catch (error) {

        console.error(
            "Honors Thesis chart: failed to fetch accuracy.csv.",
            error
        );

        return null;
    }


    if (!response.ok) {

        console.error(
            `Honors Thesis chart: accuracy.csv returned HTTP ${response.status}.`
        );

        return null;
    }


    const csv = await response.text();


    const rows = csv
        .trim()
        .split(/\r?\n/)
        .slice(1)
        .map(row => {

            const values =
                row.split(",").map(
                    value => value.trim()
                );

            const [
                model,
                testSet,
                genderID,
                accuracy
            ] = values;

            return {

                model,

                testSet,

                genderID,

                accuracy:
                    Number(accuracy)

            };

        })
        .filter(row =>
            row.model &&
            row.testSet &&
            row.genderID &&
            Number.isFinite(row.accuracy)
        );


    if (!rows.length) {

        console.error(
            "Honors Thesis chart: no valid rows were found in accuracy.csv."
        );

        return null;
    }


    return rows;

}


/*
=====================================================
DATA LOOKUP
=====================================================
*/

function getAccuracy(
    rows,
    model,
    testSet,
    genderID
) {

    const row = rows.find(
        row =>
            row.model === model &&
            row.testSet === testSet &&
            row.genderID === genderID
    );


    return row
        ? row.accuracy
        : null;

}


/*
=====================================================
CHART PLUGINS
=====================================================

Shared plugins used by all three charts.
=====================================================
*/


/*
-----------------------------------------------------
Chance line
-----------------------------------------------------
*/

const honorsThesisChanceLine = {

    id: "chanceLine",

    afterDraw(chart) {

        const {
            ctx,
            chartArea,
            scales
        } = chart;


        if (
            !chartArea ||
            !scales.y
        ) {
            return;
        }


        const y =
            scales.y.getPixelForValue(50);


        ctx.save();


        ctx.beginPath();


        ctx.setLineDash(
            [2, 3]
        );


        ctx.moveTo(
            chartArea.left,
            y
        );


        ctx.lineTo(
            chartArea.right,
            y
        );


        ctx.strokeStyle =
            "#333";


        ctx.lineWidth = 1;


        ctx.stroke();


        ctx.restore();

    }

};


/*
-----------------------------------------------------
Bar value labels
-----------------------------------------------------
*/

const honorsThesisBarLabels = {

    id: "barLabels",

    afterDatasetsDraw(chart) {

        const {
            ctx
        } = chart;


        chart.data.datasets.forEach(
            (dataset, datasetIndex) => {

                const meta =
                    chart.getDatasetMeta(
                        datasetIndex
                    );


                meta.data.forEach(
                    (bar, index) => {

                        const value =
                            dataset.data[index];


                        if (
                            value == null ||
                            !bar
                        ) {
                            return;
                        }


                        ctx.save();


                        ctx.fillStyle =
                            "black";


                        ctx.font =
                            "bold 9px Noto Sans";


                        ctx.textAlign =
                            "center";


                        ctx.textBaseline =
                            "middle";


                        ctx.fillText(

                            Number(value)
                                .toFixed(1),

                            bar.x,

                            bar.y + 10

                        );


                        ctx.restore();

                    }
                );

            }
        );

    }

};

// ============================================================
// PUBLICATION CHARTS
// ============================================================

/*
=====================================================
LOAD PUBLICATIONS CSV
=====================================================

Expected CSV format:

Year,Month,Type,AuthorLvl,Title,Journal,Conference,Location,Note

Example:

2026,4,Presentation,1,Beyond the Black Box,...,...
2025,4,Presentation,2,Is Friendship in the Cards?,...
2023,5,Publication,1,The Impact of Biases...,...
=====================================================
*/

async function loadPublicationsData() {

    let response;


    try {

        response = await fetch(
            "/assets/media/publications.csv",
            {
                cache: "no-cache"
            }
        );

    } catch (error) {

        console.error(
            "Publications chart: failed to fetch publications.csv.",
            error
        );

        return null;

    }


    if (!response.ok) {

        console.error(
            `Publications chart: publications.csv returned HTTP ${response.status}.`
        );

        return null;

    }


    const csv =
        await response.text();


    const rows =
        csv
            .trim()
            .split(/\r?\n/)
            .slice(1)
            .map(row => {

                const values =
                    row.split(",").map(
                        value => value.trim()
                    );


                const [
                    year,
                    month,
                    type,
                    authorLvl,
                    role,
                    title,
                    journal,
                    conference,
                    location
                ] = values;


                return {

                    year:
                        Number(year),

                    month:
                        Number(month),

                    type:
                        type,

                    authorLvl:
                        Number(authorLvl),

                    role:
                        role,

                    title:
                        title,

                    journal:
                        journal,

                    conference:
                        conference,

                    location:
                        location

                };

            })
            .filter(row =>

                Number.isFinite(row.year) &&

                Number.isFinite(row.month) &&

                row.type &&

                Number.isFinite(row.authorLvl) &&

                row.role &&

                row.title

            );


    if (!rows.length) {

        console.error(
            "Publications chart: no valid rows were found in publications.csv."
        );

        return null;

    }


    return rows;

}

    /* DIGITAL LIBRARY CHARTS */

/*
=====================================================
OBJECT TYPES CHART
=====================================================

Creates a polar chart showing the number of
research outputs by year and output type.

HTML:

data-chart="objects-type"
id="objectsTypeChart"
=====================================================
*/

async function createObjectTypeChart(canvas) {

    if (!canvas) {
        console.warn(
            "Object Type chart: type chart canvas was not found."
        );
        return;
    }

    if (isChartInitialized(canvas)) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.error(
            "Object Type chart: Chart.js is not loaded."
        );
        return;
    }

    markChartInitialized(canvas);

    const existingChart = Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }

    const colors = {
        "Single and Multi Image": "#c0a763",
        "Oral History": "#989da7",
        "Compound": "#96aed1"
    };



    new Chart(canvas, {

        type: "polarArea",

        data: {

            labels: [
                "Single and Multi Image",
                "Compound",
                "Oral History"
            ],

            datasets: [
                {
                    data: [149, 150, 69],

                    backgroundColor: [
                        colors["Single and Multi Image"],
                        colors["Compound"],
                        colors["Oral History"]
                    ],

                    borderColor: [
                            "#97771d",   // darker edge for Single and Multi Image
                            "#5456b4",   // darker edge for Compound
                            "#393b3f"   // darker edge for Oral History
                        ],

                    borderWidth: 1.5
                }
            ]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            layout: {
                padding: 2
            },

            scales: {
                r: {
                    ticks: {
                        display: false
                    }
                }
            },

            plugins: {

                legend: {
                    display: false
                },
                callbacks: {
                    label(context) {
                        return `${context.label}: ${context.raw}`;
                    }
                }
            }
        }
    });
}


/*
=====================================================
OBJECT TYPES CHART
=====================================================

Creates a polar chart showing the number of
research outputs by year and output type.

HTML:

data-chart="objects-type"
id="objectsTypeChart"
=====================================================
*/

async function createUploadsMonthChart(canvas) {

    if (!canvas) {

        console.warn(
            "Uploads chart: month chart canvas was not found."
        );

        return;
    }


    if (isChartInitialized(canvas)) {
        return;
    }


    if (typeof Chart === "undefined") {

        console.error(
            "Uploads chart: Chart.js is not loaded."
        );

        return;
    }


    markChartInitialized(canvas);

    /*
    -------------------------------------------------
    Destroy existing chart
    -------------------------------------------------
    */

    const existingChart =
        Chart.getChart(canvas);


    if (existingChart) {
        existingChart.destroy();
    }

    /*
    -------------------------------------------------
    Create line chart
    -------------------------------------------------
    */

    new Chart(canvas, {

        type: "line",


        data: {

            labels:
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],

            datasets: [

                {

                    data:
                        [1802, 1322, 1043, 2500, 1765, 342, 487, 2895, 1703, 1092, 1183, 230, 1424, 640, 251],

                    borderColor:
                        "#a3491f",

                    backgroundColor:
                        "#e2b49f",

                    borderWidth:
                        1,

                    pointBackgroundColor:
                        "#a3491f",

                    pointBorderColor:
                        "#a3491f",

                    pointRadius:
                        2,

                    pointHoverRadius:
                        4,

                    tension:
                        0.25,

                    fill:
                        true

                }

            ]

        },


        options: {

            responsive: true,

            maintainAspectRatio: false,


            layout: {

                padding: {

                    top: 2,

                    right: 3,

                    left: 3,

                    bottom: 2

                }

            },


            scales: {

                x: {

                    title: {

                        display: false

                    },

                    grid: {

                        display: false

                    },

                    ticks: {
                        stepSize:
                            3,

                        color:
                            "#666",

                        font: {

                            size: 8

                        }

                    }

                },


                y: {

                    beginAtZero:
                        true,

                    ticks: {

                        stepSize:
                            750,

                        precision:
                            0,

                        color:
                            "#666",

                        font: {

                            size: 8

                        }

                    },

                    title: {

                        display: false

                    },

                    grid: {

                        color:
                            "#dddddd"

                    }

                }

            },


            plugins: {

                /*
                -------------------------------------
                No legend
                -------------------------------------
                */

                legend: {

                    display: false

                },


                tooltip: {
                    callbacks: {
                        label(context) {
                                return `Uploads: ${context.raw}`;
                            }
                        }
                }
            }
        }
    });
}

/*
=====================================================
VOLUNTEERING STATS PER MONTH CHART
=====================================================

Creates a line chart showing the amount of volunteering
 items completed per month.

HTML:

data-chart="volunteer-month"
id="volunteerMonthChart"
=====================================================
*/

async function createVolunteerMonthChart(canvas) {

    if (!canvas) {

        console.warn(
            "Volunteering chart: month chart canvas was not found."
        );

        return;
    }


    if (isChartInitialized(canvas)) {
        return;
    }


    if (typeof Chart === "undefined") {

        console.error(
            "Volunteering chart: Chart.js is not loaded."
        );

        return;
    }


    markChartInitialized(canvas);

    /*
    -------------------------------------------------
    Destroy existing chart
    -------------------------------------------------
    */

    const existingChart =
        Chart.getChart(canvas);


    if (existingChart) {
        existingChart.destroy();
    }

    /*
    -------------------------------------------------
    Create line chart
    -------------------------------------------------
    */

    new Chart(canvas, {

        type: "line",


        data: {

            labels:
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],

            datasets: [

                {

                    data:
                        [0, 0, 0, 0, 0, 0, 17, 127, 80, 132, 72, 60, 311, 130, 152],

                    borderColor:
                        "#a31f1f",

                    backgroundColor:
                        "#e29f9f",

                    borderWidth:
                        1,

                    pointBackgroundColor:
                        "#a31f1f",

                    pointBorderColor:
                        "#a31f1f",

                    pointRadius:
                        2,

                    pointHoverRadius:
                        4,

                    tension:
                        0.25,

                    fill:
                        true

                }

            ]

        },


        options: {

            responsive: true,

            maintainAspectRatio: false,


            layout: {

                padding: {

                    top: 2,

                    right: 3,

                    left: 3,

                    bottom: 2

                }

            },


            scales: {

                x: {

                    title: {

                        display: false

                    },

                    grid: {

                        display: false

                    },

                    ticks: {
                        stepSize:
                            3,

                        color:
                            "#666",

                        font: {

                            size: 8

                        }

                    }

                },


                y: {

                    beginAtZero:
                        true,

                    ticks: {

                        stepSize:
                            750,

                        precision:
                            0,

                        color:
                            "#666",

                        font: {

                            size: 8

                        }

                    },

                    title: {

                        display: false

                    },

                    grid: {

                        color:
                            "#dddddd"

                    }

                }

            },


            plugins: {

                /*
                -------------------------------------
                No legend
                -------------------------------------
                */

                legend: {

                    display: false

                },


                tooltip: {
                    callbacks: {
                        label(context) {
                                return `Volunteer edits: ${context.raw}`;
                            }
                        }
                }
            }
        }
    });
}

/*
=====================================================
MONTHLY WORK CHART
=====================================================

Creates a stacked bar chart showing the number of
research outputs by year and output type.

HTML:

data-chart="work-breakdown"
id="workBreakdownChart"
=====================================================
*/

async function createWorkCompletedChart(canvas) {

    if (!canvas) {
        console.warn("Work Completed chart: canvas was not found.");
        return;
    }

    if (isChartInitialized(canvas)) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.error("Work Completed chart: Chart.js is not loaded.");
        return;
    }

    markChartInitialized(canvas);

    const existingChart = Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }

    // ------------------------------------------
    // Replace these with your actual totals
    // ------------------------------------------

    const values = {
        digitization: 7312,
        metadata: 7352,
        uploads: 18782,
        fixes: 24711
    };

    const total =
        values.digitization +
        values.metadata +
        values.uploads +
        values.fixes;

    const percentages = {
        digitization: (values.digitization / total) * 100,
        metadata: (values.metadata / total) * 100,
        uploads: (values.uploads / total) * 100,
        fixes: (values.fixes / total) * 100
    };

    new Chart(canvas, {

        type: "bar",

        data: {

            labels: [
                "Digitization",
                "Metadata",
                "Uploads",
                "Fixes"
            ],

            datasets: [
                {
                    data: [
                        values.digitization,
                        values.metadata,
                        values.uploads,
                        values.fixes
                    ],

                    backgroundColor: [
                        "#ac3713",
                        "#b88e1b",
                        "#196616",
                        "#115979"
                    ],

                    borderRadius: 4,

                    borderSkipped: false,

                    barThickness: 18,

                    maxBarThickness: 18
                }
            ]

        },

        options: {

            indexAxis: "y",

            responsive: true,

            maintainAspectRatio: false,

            animation: false,

            layout: {
                padding: {
                    top: 2,
                    right: 8,
                    bottom: 2,
                    left: 0
                }
            },

            scales: {

                x: {
                    display: false,

                    beginAtZero: true,

                    grid: {
                        display: false
                    }
                },

                y: {
                    display: true,

                    grid: {
                        display: false
                    },

                    border: {
                        display: false
                    },

                    ticks: {
                        color: "#555",

                        font: {
                            size: 9
                        },

                        padding: 4
                    }
                }

            },

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    displayColors: false,

                    callbacks: {

                        title(context) {
                            return context[0].label;
                        },

                        label(context) {

                            const index = context.dataIndex;

                            const keys = [
                                "digitization",
                                "metadata",
                                "uploads"
                            ];

                            const key = keys[index];

                            return [
                                `Count: ${values[key].toLocaleString()}`,
                                `Share: ${percentages[key].toFixed(1)}%`
                            ];
                        }

                    }

                }

            }

        },

        plugins: [

            {

                id: "workCompletedLabels",

                afterDatasetsDraw(chart) {

                    const {
                        ctx
                    } = chart;

                    const meta = chart.getDatasetMeta(0);

                    const keys = [
                        "digitization",
                        "metadata",
                        "uploads",
                        "fixes"
                    ];

                    ctx.save();

                    ctx.font = "600 8px sans-serif";

                    ctx.textBaseline = "middle";

                    meta.data.forEach((bar, index) => {

                        const key = keys[index];

                        const count =
                            values[key].toLocaleString();

                        const percentage =
                            percentages[key].toFixed(0) + "%";

                        const label =
                            `${count} (${percentage})`;

                        // Keep the label inside the bar when
                        // the bar is wide enough.
                        const textWidth =
                            ctx.measureText(label).width;

                        const inside =
                            bar.width > textWidth + 12;

                        ctx.fillStyle =
                            inside ? "#ffffff" : "#555555";

                        ctx.textAlign =
                            inside ? "right" : "left";

                        const x = inside
                            ? bar.x - 6
                            : bar.x + 6;

                        ctx.fillText(
                            label,
                            x,
                            bar.y
                        );

                    });

                    ctx.restore();
                }

            }

        ]

    });

}

/*
=====================================================
VOLUNTEER DISTRIBUTION PIE CHART
=====================================================

Creates a pie chart showing the distribution of
volunteer efforts by website/organization.

HTML:

data-chart="volDist"
id="volunteerDistributionChart"
=====================================================
*/

async function createVolunteerDistributionChart(canvas) {

    if (!canvas) {
        console.warn("Volunteer chart: distribution chart canvas was not found.");
    }

    if (isChartInitialized(canvas)) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.error(
            "Volunteer chart: Chart.js is not loaded."
        );
        return;
    }

    markChartInitialized(canvas);

    const existingChart =
        Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }

    /*
    -------------------------------------------------
    Colors
    -------------------------------------------------
    */

    const colors = {

        "Citizen Archivist":
            "#8f2355",

        "Colored Conventions":
            "#ac3713",

        "LCDL":
            "#b16107",

        "LOC":
            "#b88e1b",

        "Open Library":
            "#76801d",

        "SNAC":
            "#196616",

        "Volunpeer":
            "#2a6868",

        "Wikidata":
            "#1d698a",

        "Wikipedia":
            "#334192",

        "WikiSource":
            "#571c86",

        "Zooniverse":
            "#942b82"

    };

    /*
    -------------------------------------------------
    Create pie chart
    -------------------------------------------------
    */

    new Chart(canvas, {

        type: "pie",

        data: {

            labels: ["Citizen Archivist", "Colored Conventions", "LCDL", "LOC", "Open Library", "SNAC", 
                "Volunpeer", "Wikidata", "Wikipedia", "WikiSource", "Zooniverse"],

            datasets: [

                {
                    data:
                       [4, 2, 4, 141, 143, 107, 2, 470, 398, 24, 7],

                    backgroundColor: [
                        colors["Citizen Archivist"],
                        colors["Colored Conventions"],
                        colors["LCDL"],
                        colors["LOC"],
                        colors["Open Library"],
                        colors["SNAC"],
                        colors["Volunpeer"],
                        colors["Wikidata"],
                        colors["Wikipedia"],
                        colors["WikiSource"],
                        colors["Zooniverse"]
                    ],

                    borderColor: [
                            "#570c5a",   // Citizen Archivist
                            "#8b2e11",   // Colored Conventions
                            "#834d0f",   // LCDL
                            "#7e5f0b",   // LOC
                            "rgb(84, 107, 21)",   // Open Library
                            "#1b6619",   // SNAC
                            "#064b39",   // Volunpeer
                            "#114961",   // Wikidata
                            "#10193d",   // Wikipedia
                            "#370f57",   // Wikisource
                            "#922780",   // Zooniverse
                        ],

                    borderWidth: 1.5
                }
            ]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,


            cutout: "60%",


            layout: {

                padding: 5

            },


            plugins: {

                /*
                -------------------------------------
                Remove legend
                -------------------------------------
                */


                legend: {

                    display: false

                },


                /*
                -------------------------------------
                Tooltip
                -------------------------------------
                */

                tooltip: {

                    callbacks: {

                        label(context) {

                            return (
                                `${context.label}: ` +
                                `${context.raw}`
                            );

                        }

                    }

                }

            }

        },


        plugins: []
    });
}

/*
=====================================================
SNAC DISTRIBUTION PIE CHART
=====================================================

Creates a pie chart showing the distribution of
SNAC efforts per edit type.

HTML:

data-chart="snacDist"
id="snacDistributionChart"
=====================================================
*/


async function createSnacDistributionChart(canvas) {

    if (!canvas) {
        console.warn("SNAC chart: distribution chart canvas was not found.");
    }

    if (isChartInitialized(canvas)) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.error(
            "SNAC Distribution chart: Chart.js is not loaded."
        );
        return;
    }

    markChartInitialized(canvas);

    const existingChart =
        Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }

    /*
    -------------------------------------------------
    Colors
    -------------------------------------------------
    */

    const colors = {

        "Personal":
            "#ac3713",


        "Corporate":
            "#b88e1b",

        "Resources":
            "#196616",

        "Families":
           "#115979",

        "Merges":
            "#581179",

    };

    /*
    -------------------------------------------------
    Create pie chart
    -------------------------------------------------
    */

    new Chart(canvas, {

        type: "pie",

        data: {

            labels: ["Personal", "Corporate", "Resources", "Families", "Merges"],

            datasets: [

                {
                    data:
                       [25, 25, 10, 0, 7],

                    backgroundColor: [
                        colors["Personal"],
                        colors["Corporate"],
                        colors["Resources"],
                        colors["Families"],
                        colors["Merges"],
                    ],

                    borderColor: [
                        "#792106",   // Personal
                        "#703e04", // Corporate
                        "#7e5e05", // Resources
                        "#083f06", // Families
                        "#053246", // Merges
                        ],

                    borderWidth: 1.5
                }
            ]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,


            cutout: "60%",


            layout: {

                padding: 5

            },


            plugins: {

                /*
                -------------------------------------
                Remove legend
                -------------------------------------
                */


                legend: {

                    display: false

                },


                /*
                -------------------------------------
                Tooltip
                -------------------------------------
                */

                tooltip: {

                    callbacks: {

                        label(context) {

                            return (
                                `${context.label}: ` +
                                `${context.raw}`
                            );

                        }

                    }

                }

            }

        },


        plugins: []
    });
}

/*
=====================================================
SNAC EDITS BAR CHART
=====================================================

Creates a bar chart showing the amount of
SNAC edits per edit type.

HTML:

data-chart="snacEdits"
id="snacEditsChart"
=====================================================
*/


async function createSnacEditsChart(canvas) {

    if (!canvas) {
        console.warn("SNAC Edits chart: canvas was not found.");
        return;
    }

    if (isChartInitialized(canvas)) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.error("SNAC Edits chart: Chart.js is not loaded.");
        return;
    }

    markChartInitialized(canvas);

    const existingChart = Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }

    // ------------------------------------------
    // Replace these with your actual totals
    // ------------------------------------------

    const values = {
        personal: 25,
        corporate: 25,
        resources: 10,
        families: 0,
        merges: 7
    };

    const total =
        values.personal +
        values.corporate +
        values.resources +
        values.families +
        values.merges;

    const percentages = {
        personal: (values.personal / total) * 100,
        corporate: (values.corporate / total) * 100,
        resources: (values.resources / total) * 100,
        families: (values.families / total) * 100,
        merges: (values.merges / total) * 100
    };

    new Chart(canvas, {

        type: "bar",

        data: {

            labels: [
                "Personal",
                "Corporate",
                "Resources",
                "Families",
                "Merges"
            ],

            datasets: [
                {
                    data: [
                        values.personal,
                        values.corporate,
                        values.resources,
                        values.families,
                        values.merges
                    ],

                    backgroundColor: [
                        "#ac3713",
                        "#b88e1b",
                        "#196616",
                        "#115979",
                        "#581179"
                    ],

                    borderRadius: 4,

                    borderSkipped: false,

                    barThickness: 18,

                    maxBarThickness: 18
                }
            ]

        },

        options: {

            indexAxis: "y",

            responsive: true,

            maintainAspectRatio: false,

            animation: false,

            layout: {
                padding: {
                    top: 2,
                    right: 8,
                    bottom: 2,
                    left: 0
                }
            },

            scales: {

                x: {
                    display: false,

                    beginAtZero: true,

                    grid: {
                        display: false
                    }
                },

                y: {
                    display: true,

                    grid: {
                        display: false
                    },

                    border: {
                        display: false
                    },

                    ticks: {
                        color: "#555",

                        font: {
                            size: 9
                        },

                        padding: 4
                    }
                }

            },

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    displayColors: false,

                    callbacks: {

                        title(context) {
                            return context[0].label;
                        },

                        label(context) {

                            const index = context.dataIndex;

                            const keys = [
                                "personal",
                                "corporate",
                                "resources",
                                "families",
                                "merges"
                            ];

                            const key = keys[index];

                            return [
                                `Count: ${values[key].toLocaleString()}`,
                                `Share: ${percentages[key].toFixed(1)}%`
                            ];
                        }

                    }

                }

            }

        },

        plugins: [

            {

                id: "snacEditLabels",

                afterDatasetsDraw(chart) {

                    const {
                        ctx
                    } = chart;

                    const meta = chart.getDatasetMeta(0);

                    const keys = [
                        "personal",
                        "corporate",
                        "resources",
                        "families",
                        "merges"
                    ];

                    ctx.save();

                    ctx.font = "600 8px sans-serif";

                    ctx.textBaseline = "middle";

                    meta.data.forEach((bar, index) => {

                        const key = keys[index];

                        const count =
                            values[key].toLocaleString();

                        const percentage =
                            percentages[key].toFixed(0) + "%";

                        const label =
                            `${count} (${percentage})`;

                        // Keep the label inside the bar when
                        // the bar is wide enough.
                        const textWidth =
                            ctx.measureText(label).width;

                        const inside =
                            bar.width > textWidth + 12;

                        ctx.fillStyle =
                            inside ? "#ffffff" : "#555555";

                        ctx.textAlign =
                            inside ? "right" : "left";

                        const x = inside
                            ? bar.x - 6
                            : bar.x + 6;

                        ctx.fillText(
                            label,
                            x,
                            bar.y
                        );

                    });

                    ctx.restore();
                }

            }

        ]

    });

}

/*
==========================================
OPEN LIBRARY EDITS BAR CHART
==========================================

Creates a bar chart showing the amount of
OpenLibrary edits per edit type:

HTML:

data-chart="openLibEdits"
id="openLibEditsChart"
*/

async function createOpenLibraryEditsChart(canvas) {

    if (!canvas) {
        console.warn("OL Edits chart: canvas was not found.");
        return;
    }

    if (isChartInitialized(canvas)) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.error("OL Edits chart: Chart.js is not loaded.");
        return;
    }

    markChartInitialized(canvas);

    const existingChart = Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }

    // ------------------------------------------
    // Replace these with your actual totals
    // ------------------------------------------

    const values = {
        authors: 9,
        books: 28,
        translations: 35,
        suggestedDelete: 0,
        merges: 0
    };

    const total =
        values.authors +
        values.books +
        values.translations +
        values.suggestedDelete +
        values.merges;

    const percentages = {
        authors: (values.authors / total) * 100,
        books: (values.books / total) * 100,
        translations: (values.translations / total) * 100,
        suggestedDelete: (values.suggestedDelete / total) * 100,
        merges: (values.merges / total) * 100
    };

    new Chart(canvas, {

        type: "bar",

        data: {

            labels: [
                "Author Pages",
                "Books",
                "Translations",
                "Suggested Deletions",
                "Merges"
            ],

            datasets: [
                {
                    data: [
                        values.authors,
                        values.books,
                        values.translations,
                        values.suggestedDelete,
                        values.merges
                    ],

                    backgroundColor: [
                        "#ac3713",
                        "#b88e1b",
                        "#196616",
                        "#115979",
                        "#581179"
                    ],

                    borderRadius: 4,

                    borderSkipped: false,

                    barThickness: 18,

                    maxBarThickness: 18
                }
            ]

        },

        options: {

            indexAxis: "y",

            responsive: true,

            maintainAspectRatio: false,

            animation: false,

            layout: {
                padding: {
                    top: 2,
                    right: 8,
                    bottom: 2,
                    left: 0
                }
            },

            scales: {

                x: {
                    display: false,

                    beginAtZero: true,

                    grid: {
                        display: false
                    }
                },

                y: {
                    display: true,

                    grid: {
                        display: false
                    },

                    border: {
                        display: false
                    },

                    ticks: {
                        color: "#555",

                        font: {
                            size: 9
                        },

                        padding: 4
                    }
                }

            },

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    displayColors: false,

                    callbacks: {

                        title(context) {
                            return context[0].label;
                        },

                        label(context) {

                            const index = context.dataIndex;

                            const keys = [
                                "authors",
                                "books",
                                "translations",
                                "suggestedDelete",
                                "merges"
                            ];

                            const key = keys[index];

                            return [
                                `Count: ${values[key].toLocaleString()}`,
                                `Share: ${percentages[key].toFixed(1)}%`
                            ];
                        }

                    }

                }

            }

        },

        plugins: [

            {

                id: "openLibEditLabels",

                afterDatasetsDraw(chart) {

                    const {
                        ctx
                    } = chart;

                    const meta = chart.getDatasetMeta(0);

                    const keys = [
                        "authors",
                        "books",
                        "translations",
                        "suggestedDelete",
                        "merges"
                    ];

                    ctx.save();

                    ctx.font = "600 8px sans-serif";

                    ctx.textBaseline = "middle";

                    meta.data.forEach((bar, index) => {

                        const key = keys[index];

                        const count =
                            values[key].toLocaleString();

                        const percentage =
                            percentages[key].toFixed(0) + "%";

                        const label =
                            `${count} (${percentage})`;

                        // Keep the label inside the bar when
                        // the bar is wide enough.
                        const textWidth =
                            ctx.measureText(label).width;

                        const inside =
                            bar.width > textWidth + 12;

                        ctx.fillStyle =
                            inside ? "#ffffff" : "#555555";

                        ctx.textAlign =
                            inside ? "right" : "left";

                        const x = inside
                            ? bar.x - 6
                            : bar.x + 6;

                        ctx.fillText(
                            label,
                            x,
                            bar.y
                        );

                    });

                    ctx.restore();
                }

            }

        ]

    });

}

/*
=====================================================
WIKI EDITS BAR CHART
=====================================================

Creates a bar chart showing the amount of
Wikipedia edits per edit type.

HTML:

data-chart="wikiEdits"
id="wikiEditsChart"
=====================================================
*/


async function createWikiEditsChart(canvas) {

    if (!canvas) {
        console.warn("Wiki Edits chart: canvas was not found.");
        return;
    }

    if (isChartInitialized(canvas)) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.error("Wiki Edits chart: Chart.js is not loaded.");
        return;
    }

    markChartInitialized(canvas);

    const existingChart = Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }

    // ------------------------------------------
    // Replace these with your actual totals
    // ------------------------------------------

    const keys = ["newArticles", "copyedit", "links", "src", "categories"];
    const labels = ["New Articles", "Copyedits", "Links", "Sources", "Categories"];

    const values = {
        newArticles: 18,
        copyedit: 191,
        links: 161,
        src: 103,
        categories: 73,
    };

    const total =
        values.newArticles +
        values.copyedit +
        values.links +
        values.src +
        values.categories;

    const percentages = {
        newArticles: (values.newArticles / total) * 100,
        copyedit: (values.copyedit / total) * 100,
        links: (values.links / total) * 100,
        src: (values.src / total) * 100,
        categories: (values.categories / total) * 100
    };

    new Chart(canvas, {

        type: "bar",

        data: {

            labels: [
                "New Articles",
                "Copyedits",
                "Links",
                "Sources",
                "Categories",
            ],

            datasets: [
                {
                    data: keys.map(k => values[k]),

                    backgroundColor: [
                        "#ac3713", // New Articles
                        "#b16107", // Copyedits
                        "#b88e1b", // Links
                        "#196616", // Sources
                        "#115979", // Categories
                    ],

                    borderRadius: 4,

                    borderSkipped: false,

                    barThickness: 18,

                    maxBarThickness: 18
                }
            ]

        },

        options: {

            indexAxis: "y",

            responsive: true,

            maintainAspectRatio: false,

            animation: false,

            layout: {
                padding: {
                    top: 2,
                    right: 8,
                    bottom: 2,
                    left: 0
                }
            },

            scales: {

                x: {
                    display: false,

                    beginAtZero: true,

                    grid: {
                        display: false
                    }
                },

                y: {
                    display: true,

                    grid: {
                        display: false
                    },

                    border: {
                        display: false
                    },

                    ticks: {
                        color: "#555",

                        font: {
                            size: 9
                        },

                        padding: 4
                    }
                }

            },

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    displayColors: false,

                    callbacks: {

                        title(context) {
                            return context[0].label;
                        },

                        label(context) {
                            const key = keys[context.dataIndex];
                            return [
                                `Count: ${values[key].toLocaleString()}`,
                                `Share: ${percentages[key].toFixed(1)}%`
                            ];
                        }

                    }

                }

            }

        },

        plugins: [

            {

                id: "wikiEditsLabels",

                afterDatasetsDraw(chart) {
                    const { ctx } = chart;
                    const meta = chart.getDatasetMeta(0);

                    ctx.save();
                    ctx.font = "600 8px sans-serif";
                    ctx.textBaseline = "middle";

                    meta.data.forEach((bar, index) => {
                        const key = keys[index];
                        const label = `${values[key].toLocaleString()} (${percentages[key].toFixed(0)}%)`;

                        const textWidth = ctx.measureText(label).width;
                        const inside = bar.width > textWidth + 12;

                        ctx.fillStyle = inside ? "#ffffff" : "#555555";
                        ctx.textAlign = inside ? "right" : "left";
                        ctx.fillText(label, inside ? bar.x - 6 : bar.x + 6, bar.y);
                    });

                    ctx.restore();
                }

            }

        ]

    });

}

/*
=====================================================
WIKI DISTRIBUTION PIE CHART
=====================================================

Creates a pie chart showing the distribution of
wiki efforts per edit type.

HTML:

data-chart="wikiDist"
id="wikiDistributionChart"
=====================================================
*/


async function createWikiDistributionChart(canvas) {

    if (!canvas) {
        console.warn("Wiki chart: distribution chart canvas was not found.");
    }

    if (isChartInitialized(canvas)) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.error(
            "Wiki Distribution chart: Chart.js is not loaded."
        );
        return;
    }

    markChartInitialized(canvas);

    const existingChart =
        Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }

    /*
    -------------------------------------------------
    Colors
    -------------------------------------------------
    */

    const colors = {

        "New Articles":
            "#ac3713",

        "Copyedits":
            "#b16107",

        "Links":
            "#b88e1b",

        "Sources":
            "#196616",

        "Categories":
            "#115979",

    };

    /*
    -------------------------------------------------
    Create pie chart
    -------------------------------------------------
    */

    new Chart(canvas, {

        type: "pie",

        data: {

            labels: ["New Articles", "Copyedits", "Links", "Sources", "Categories"],

            datasets: [

                {
                    data:
                       [18, 191, 161, 103, 73],

                    backgroundColor: [
                        colors["New Articles"],
                        colors["Copyedits"],
                        colors["Links"],
                        colors["Sources"],
                        colors["Categories"],
                    ],

                    borderColor: [
                        "#792106",   // New Articles
                        "#703e04", // Copyedits
                        "#7e5e05", // Links
                        "#083f06", // Sources
                        "#053246", // Categories
                        ],

                    borderWidth: 1.5
                }
            ]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,


            cutout: "60%",


            layout: {

                padding: 5

            },


            plugins: {

                /*
                -------------------------------------
                Remove legend
                -------------------------------------
                */


                legend: {

                    display: false

                },


                /*
                -------------------------------------
                Tooltip
                -------------------------------------
                */

                tooltip: {

                    callbacks: {

                        label(context) {

                            return (
                                `${context.label}: ` +
                                `${context.raw}`
                            );

                        }

                    }

                }

            }

        },


        plugins: []
    });
}


/*
=====================================================
LOC DISTRIBUTION PIE CHART
=====================================================

Creates a pie chart showing the distribution of
LOC efforts per edit type.

HTML:

data-chart="locDist"
id="locDistributionChart"
=====================================================
*/

async function createLOCDistributionChart(canvas) {

    if (!canvas) {
        console.warn("LOC chart: distribution chart canvas was not found.");
    }

    if (isChartInitialized(canvas)) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.error(
            "LOC Distribution chart: Chart.js is not loaded."
        );
        return;
    }

    markChartInitialized(canvas);

    const existingChart =
        Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }

    /*
    -------------------------------------------------
    Colors
    -------------------------------------------------
    */

    const colors = {

        "Reviews":
            "#b88e1b",

        "Transcriptions":
            "#115979",

    };

    /*
    -------------------------------------------------
    Create pie chart
    -------------------------------------------------
    */

    new Chart(canvas, {

        type: "pie",

        data: {

            labels: ["Reviews", "Transcriptions"],

            datasets: [

                {
                    data:
                       [23, 78],

                    backgroundColor: [
                        colors["Reviews"],
                        colors["Transcriptions"],
                    ],

                    borderColor: [
                            "#7e5e05",   // Reviews
                            "#324283",   // Transcriptions
                        ],

                    borderWidth: 1.5
                }
            ]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,


            cutout: "60%",


            layout: {

                padding: 5

            },


            plugins: {

                /*
                -------------------------------------
                Remove legend
                -------------------------------------
                */


                legend: {

                    display: false

                },


                /*
                -------------------------------------
                Tooltip
                -------------------------------------
                */

                tooltip: {

                    callbacks: {

                        label(context) {

                            return (
                                `${context.label}: ` +
                                `${context.raw}`
                            );

                        }

                    }

                }

            }

        },


        plugins: []
    });
}

/*
=====================================================
PUBLICATION TYPE CHART
=====================================================

Creates a stacked bar chart showing the number of
research outputs by year and output type.

HTML:

data-chart="publications"
id="publicationTypeChart"
=====================================================
*/

async function createPublicationTypeChart(canvas) {

    if (!canvas) {
        console.warn("Publications chart: type chart canvas was not found.");
        return;
    }

    if (isChartInitialized(canvas)) {
        return;
    }

    if (typeof Chart === "undefined") {
        console.error(
            "Publications chart: Chart.js is not loaded."
        );
        return;
    }

    markChartInitialized(canvas);

    const publications =
        await loadPublicationsData();

    if (!publications) {
        canvas.dataset.chartInitialized = "false";
        return;
    }

    const existingChart =
        Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }


    /*
    -------------------------------------------------
    Count publications by type
    -------------------------------------------------
    */

    const typeCounts = {};

    publications.forEach(publication => {

        const type = publication.type;

        typeCounts[type] =
            (typeCounts[type] || 0) + 1;

    });


    const types =
        Object.keys(typeCounts);


    /*
    -------------------------------------------------
    Colors
    -------------------------------------------------
    */

    const colors = {

        Publication:
            "#cd5f66",

        Presentation:
            "#e2738c",

        Poster:
            "#ffa67c",

        Blog:
            "#f5e1a2"

    };


    const backgroundColors =
        types.map(type =>
            colors[type] || "#888888"
        );


    /*
    -------------------------------------------------
    Create donut chart
    -------------------------------------------------
    */

    new Chart(canvas, {

        type: "doughnut",

        data: {

            labels:
                types,

            datasets: [

                {

                    data:
                        types.map(
                            type =>
                                typeCounts[type]
                        ),

                    backgroundColor:
                        backgroundColors,

                    borderColor:
                        "#af474e",

                    borderWidth:
                        1

                }

            ]

        },


        options: {

            responsive: true,

            maintainAspectRatio: false,


            cutout: "60%",


            layout: {

                padding: 5

            },


            plugins: {

                /*
                -------------------------------------
                Remove legend
                -------------------------------------
                */


                legend: {

                    display: false

                },


                /*
                -------------------------------------
                Tooltip
                -------------------------------------
                */

                tooltip: {

                    callbacks: {

                        label(context) {

                            return (
                                `${context.label}: ` +
                                `${context.raw}`
                            );

                        }

                    }

                }

            }

        },


        plugins: [

        //     /*
        //     -----------------------------------------
        //     Donut labels
        //     -----------------------------------------
        //     */

        //     {

        //         id: "publicationTypeLabels",

        //         afterDraw(chart) {

        //             const {
        //                 ctx
        //             } = chart;

        //             const dataset =
        //                 chart.data.datasets[0];

        //             const meta =
        //                 chart.getDatasetMeta(0);


        //             ctx.save();


        //             ctx.font =
        //                 "bold 8px Noto Sans";

        //             ctx.fillStyle =
        //                 "#222";

        //             ctx.textAlign =
        //                 "center";

        //             ctx.textBaseline =
        //                 "middle";


        //             meta.data.forEach(
        //                 (arc, index) => {

        //                     const value =
        //                         dataset.data[index];

        //                     if (
        //                         value == null ||
        //                         value === 0
        //                     ) {
        //                         return;
        //                     }


        //                     const position =
        //                         arc.tooltipPosition();


        //                     ctx.fillText(

        //                         `${chart.data.labels[index]}: ${value}`,

        //                         position.x,

        //                         position.y

        //                     );

        //                 }
        //             );


        //             ctx.restore();

        //         }

        //     }

            ]

    });

}

/*
=====================================================
PUBLICATIONS BY YEAR CHART
=====================================================

Creates a line chart showing research outputs
by year.

=====================================================
*/


async function createPublicationsByYearChart(canvas) {

    if (!canvas) {

        console.warn(
            "Publications chart: author/year chart canvas was not found."
        );

        return;
    }


    if (isChartInitialized(canvas)) {
        return;
    }


    if (typeof Chart === "undefined") {

        console.error(
            "Publications chart: Chart.js is not loaded."
        );

        return;
    }


    markChartInitialized(canvas);


    /*
    -------------------------------------------------
    Load publication data
    -------------------------------------------------
    */

    const publications =
        await loadPublicationsData();


    if (!publications) {

        canvas.dataset.chartInitialized =
            "false";

        return;
    }


    /*
    -------------------------------------------------
    Destroy existing chart
    -------------------------------------------------
    */

    const existingChart =
        Chart.getChart(canvas);


    if (existingChart) {
        existingChart.destroy();
    }


    /*
    -------------------------------------------------
    Count publications by year
    -------------------------------------------------
    */

    const yearCounts = {};

    publications.forEach(publication => {

        const year =
            publication.year;

        yearCounts[year] =
            (yearCounts[year] || 0) + 1;

    });


    /*
    -------------------------------------------------
    Get sorted years
    -------------------------------------------------
    */

    const years =
        Object.keys(yearCounts)
            .map(Number)
            .sort(
                (a, b) => a - b
            );


    /*
    -------------------------------------------------
    Create line chart
    -------------------------------------------------
    */

    new Chart(canvas, {

        type: "line",


        data: {

            labels:
                years,

            datasets: [

                {

                    label:
                        "Publications",

                    data:
                        years.map(
                            year =>
                                yearCounts[year]
                        ),

                    borderColor:
                        "#a38b1f",

                    backgroundColor:
                        "#e2d69f",

                    borderWidth:
                        1,

                    pointBackgroundColor:
                        "#a38b1f",

                    pointBorderColor:
                        "#a38b1f",

                    pointRadius:
                        2,

                    pointHoverRadius:
                        4,

                    tension:
                        0.25,

                    fill:
                        true

                }

            ]

        },


        options: {

            responsive: true,

            maintainAspectRatio: false,


            layout: {

                padding: {

                    top: 8,

                    right: 5,

                    left: 5,

                    bottom: 2

                }

            },


            scales: {

                x: {

                    title: {

                        display: false

                    },

                    grid: {

                        display: false

                    },

                    ticks: {

                        color:
                            "#666",

                        font: {

                            size: 8

                        }

                    }

                },


                y: {

                    beginAtZero:
                        true,

                    ticks: {

                        stepSize:
                            1,

                        precision:
                            0,

                        color:
                            "#666",

                        font: {

                            size: 8

                        }

                    },

                    title: {

                        display: false

                    },

                    grid: {

                        color:
                            "#dddddd"

                    }

                }

            },


            plugins: {

                /*
                -------------------------------------
                No legend
                -------------------------------------
                */

                legend: {

                    display: false

                },


                tooltip: {

                    callbacks: {

                        label(context) {

                            return (
                                `Publications: ${context.raw}`
                            );

                        }

                    }

                }

            }

        }

    });

}

/*
=====================================================
PUBLICATION ROLE CHART
=====================================================

Instead of author level, uses "role"

Roles:

    First Author
    Co-Author
    Mentor
    Research Assistant

The chart uses stacked bars so that:

    - Total bar height = total outputs that year
    - Bar segments = role in those outputs

HTML:

data-chart="publication-role"
id="publicationRoleChart"
=====================================================
*/

async function createPublicationRoleChart(canvas) {

    if (!canvas) {

        console.warn(
            "Publications chart: role chart canvas was not found."
        );

        return;
    }


    if (isChartInitialized(canvas)) {
        return;
    }


    if (typeof Chart === "undefined") {

        console.error(
            "Publications chart: Chart.js is not loaded."
        );

        return;
    }


    markChartInitialized(canvas);


    /*
    -------------------------------------------------
    Load publication data
    -------------------------------------------------
    */

    const publications =
        await loadPublicationsData();


    if (!publications) {

        canvas.dataset.chartInitialized =
            "false";

        return;

    }


    /*
    -------------------------------------------------
    Destroy existing Chart.js instance
    -------------------------------------------------
    */

    const existingChart =
        Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }


    /*
    -------------------------------------------------
    Get years
    -------------------------------------------------
    */

    const years = [
        ...new Set(
            publications.map(
                publication =>
                    publication.year
            )
        )
    ].sort(
        (a, b) => a - b
    );


    /*
    -------------------------------------------------
    Roles
    -------------------------------------------------

    Explicit order keeps the chart meaningful:
    most independent role first.
    -------------------------------------------------
    */

    const roles = [

        "First Author",

        "Co-Author",

        "Mentor",

        "Research Assistant",

        "Data Collector"

    ];


    /*
    -------------------------------------------------
    Role colors
    -------------------------------------------------
    */

    const colors = {

        "First Author":
            "#2f8a58",

        "Co-Author":
            "#2d7388",

        "Mentor":
            "#323f8b",

        "Research Assistant":
            "#7a2e91",

        "Data Collector":
            "#000099"

    };

    /*
    -------------------------------------------------
    Build datasets
    -------------------------------------------------
    */

    const datasets =
        roles
            .map(role => {

                return {

                    label:
                        role,

                    data:
                        years.map(year =>

                            publications.filter(
                                publication =>

                                    publication.year ===
                                        year &&

                                    publication.role ===
                                        role

                            ).length

                        ),

                    backgroundColor:
                        colors[role],

                    borderColor:
                        "#0f0958",

                    borderWidth:
                        1,

                    stack:
                        "roles"

                };

            })
            /*
            Remove roles that never occur in the
            dataset so the chart stays clean.
            */
            .filter(dataset =>

                dataset.data.some(
                    value => value > 0
                )

            );


    /*
    -------------------------------------------------
    Create chart
    -------------------------------------------------
    */

    new Chart(canvas, {

        type:
            "bar",


        data: {

            labels:
                years,

            datasets:
                datasets

        },


        options: {

            responsive:
                true,

            maintainAspectRatio:
                false,


            layout: {

                padding: {

                    top: 10,

                    right: 5,

                    left: 5,

                    bottom: 5

                }

            },


            scales: {

                x: {

                    stacked:
                        true,

                    grid: {

                        display:
                            false

                    },

                    ticks: {

                        color:
                            "#666",

                        font: {

                            size:
                                9

                        }

                    },

                    title: {

                        display:
                            false

                    }

                },


                y: {

                    stacked:
                        true,

                    beginAtZero:
                        true,

                    suggestedMax:
                        5,

                    ticks: {

                        stepSize:
                            1,

                        precision:
                            0,

                        font: {

                            size:
                                9

                        },

                        color:
                            "#666"

                    },

                    title: {

                        display:
                            false

                    },

                    grid: {

                        color:
                            "#dddddd"

                    }

                }

            },


            plugins: {

                /*
                No legend — labels are provided directly
                inside the chart.
                */

                legend: {

                    display:
                        false

                },


                tooltip: {

                    callbacks: {

                        label(context) {

                            return (
                                `${context.dataset.label}: ` +
                                `${context.raw}`
                            );

                        }

                    }

                }

            }

        },


        plugins: [

            /*
            -------------------------------------------------
            Direct role labels
            -------------------------------------------------
            */

            {

                id:
                    "publicationRoleLabels",

                afterDatasetsDraw(chart) {

                    const {
                        ctx
                    } = chart;


                    chart.data.datasets.forEach(
                        (dataset, datasetIndex) => {

                            const meta =
                                chart.getDatasetMeta(
                                    datasetIndex
                                );


                            meta.data.forEach(
                                (bar, index) => {

                                    const value =
                                        dataset.data[index];


                                    /*
                                    Don't label zero
                                    values or very small
                                    segments.
                                    */

                                    if (
                                        !value ||
                                        value < 1
                                    ) {
                                        return;
                                    }


                                    const height =
                                        Math.abs(
                                            bar.base -
                                            bar.y
                                        );


                                    /*
                                    Only put text inside
                                    segments large enough
                                    to remain readable.
                                    */

                                    if (
                                        height < 14
                                    ) {
                                        return;
                                    }


                                    ctx.save();


                                    ctx.fillStyle =
                                        "#ffffff";


                                    ctx.font =
                                        "bold 7px Noto Sans";


                                    ctx.textAlign =
                                        "center";


                                    ctx.textBaseline =
                                        "middle";


                                    /*
                                    Use short labels to
                                    preserve space.
                                    */

                                    const shortRole = {

                                        "First Author":
                                            "First",

                                        "Co-Author":
                                            "Co",

                                        "Mentor":
                                            "Mentor",

                                        "Research Assistant":
                                            "RA",

                                        "Data Collector":
                                            "Data"

                                    }[
                                        dataset.label
                                    ];


                                    ctx.fillText(

                                        shortRole,

                                        bar.x,

                                        (
                                            bar.y +
                                            bar.base
                                        ) / 2

                                    );


                                    ctx.restore();

                                }

                            );

                        }

                    );

                }

            },


            /*
            -------------------------------------------------
            Total labels
            -------------------------------------------------

            Shows total number of outputs above each
            year's bar.
            -------------------------------------------------
            */

            {

                id:
                    "publicationRoleTotals",

                afterDatasetsDraw(chart) {

                    const {
                        ctx,
                        chartArea
                    } = chart;


                    if (!chartArea) {
                        return;
                    }


                    chart.data.labels.forEach(
                        (year, index) => {

                            let total = 0;


                            chart.data.datasets.forEach(
                                dataset => {

                                    total +=
                                        Number(
                                            dataset.data[index] ||
                                            0
                                        );

                                }
                            );


                            if (!total) {
                                return;
                            }


                            /*
                            Find the highest bar
                            segment.
                            */

                            const meta =
                                chart.getDatasetMeta(
                                    chart.data.datasets.length - 1
                                );


                            const bar =
                                meta.data[index];


                            if (!bar) {
                                return;
                            }


                            ctx.save();


                            ctx.fillStyle =
                                "#222";


                            ctx.font =
                                "bold 8px Noto Sans";


                            ctx.textAlign =
                                "center";


                            ctx.textBaseline =
                                "bottom";


                            ctx.fillText(

                                total,

                                bar.x,

                                chart.getDatasetMeta(
                                    chart.data.datasets.length - 1
                                ).data[index].y - 3

                            );


                            ctx.restore();

                        }

                    );

                }

            }

        ]

    });

}

/*
=====================================================
PUBLICATION AUTHOR LEVEL CHART
=====================================================

Creates a stacked bar chart showing research outputs
by year and author level.

=====================================================
*/

// async function createPublicationAuthorLevelChart(canvas) {

//     if (!canvas) {

//         console.warn(
//             "Publications chart: author level canvas was not found."
//         );

//         return;
//     }


//     if (isChartInitialized(canvas)) {
//         return;
//     }


//     if (typeof Chart === "undefined") {

//         console.error(
//             "Publications chart: Chart.js is not loaded."
//         );

//         return;
//     }


//     markChartInitialized(canvas);


//     const publications =
//         await loadPublicationsData();


//     if (!publications) {

//         canvas.dataset.chartInitialized =
//             "false";

//         return;
//     }


//     const existingChart =
//         Chart.getChart(canvas);


//     if (existingChart) {
//         existingChart.destroy();
//     }


//     /*
//     -------------------------------------------------
//     Get years
//     -------------------------------------------------
//     */

//     const years = [
//         ...new Set(
//             publications.map(
//                 publication =>
//                     publication.year
//             )
//         )
//     ].sort(
//         (a, b) => a - b
//     );


//     /*
//     -------------------------------------------------
//     Get author levels
//     -------------------------------------------------
//     */

//     const authorLevels = [
//         ...new Set(
//             publications.map(
//                 publication =>
//                     publication.authorLvl
//             )
//         )
//     ]
//         .filter(
//             level =>
//                 Number.isFinite(level)
//         )
//         .sort(
//             (a, b) => a - b
//         );


//     /*
//     -------------------------------------------------
//     Colors
//     -------------------------------------------------
//     */

//     const colors = [

//         "#4e79a7",

//         "#f28e2b",

//         "#59a14f",

//         "#e15759",

//         "#b07aa1",

//         "#76b7b2",

//         "#edc949"

//     ];


//     /*
//     -------------------------------------------------
//     Build datasets
//     -------------------------------------------------
//     */

//     const datasets =
//         authorLevels.map(
//             (level, index) => {

//                 const color =
//                     colors[
//                         index %
//                         colors.length
//                     ];


//                 return {

//                     label:
//                         `Level ${level}`,

//                     data:
//                         years.map(year =>

//                             publications.filter(
//                                 publication =>

//                                     publication.year ===
//                                         year &&

//                                     publication.authorLvl ===
//                                         level

//                             ).length

//                         ),

//                     backgroundColor:
//                         color,

//                     borderColor:
//                         color,

//                     borderWidth:
//                         1

//                 };

//             }
//         );


//     /*
//     -------------------------------------------------
//     Create compact chart
//     -------------------------------------------------
//     */

//     new Chart(canvas, {

//         type: "bar",


//         data: {

//             labels:
//                 years,

//             datasets:
//                 datasets

//         },


//         options: {

//             responsive: true,

//             maintainAspectRatio: false,


//             layout: {

//                 padding: {

//                     top: 8,

//                     right: 5,

//                     left: 5,

//                     bottom: 2

//                 }

//             },


//             scales: {

//                 x: {

//                     stacked: true,

//                     grid: {

//                         display: false

//                     },

//                     ticks: {

//                         color: "#666",

//                         font: {

//                             size: 8

//                         }

//                     },

//                     title: {

//                         display: false

//                     }

//                 },


//                 y: {

//                     stacked: true,

//                     beginAtZero: true,

//                     grid: {

//                         color: "#dddddd"

//                     },

//                     ticks: {

//                         /*
//                         No decimal points.
//                         */

//                         stepSize: 1,

//                         precision: 0,

//                         font: {

//                             size: 8

//                         },

//                         color: "#666"

//                     },

//                     title: {

//                         display: false

//                     }

//                 }

//             },


//             plugins: {

//                 /*
//                 -------------------------------------
//                 Remove legend
//                 -------------------------------------
//                 */

//                 legend: {

//                     display: false

//                 },


//                 tooltip: {

//                     callbacks: {

//                         label(context) {

//                             return (
//                                 `${context.dataset.label}: ` +
//                                 `${Math.round(context.raw)}`
//                             );

//                         }

//                     }

//                 }

//             }

//         }

//     });

// }

/*
=====================================================
HONORS THESIS CHART
=====================================================

This is your ORIGINAL overall chart.

It has intentionally been kept separate from the
model-specific charts below.
=====================================================
*/

async function createHonorsThesisChart(canvas) {

    if (!canvas) {

        console.warn(
            "Honors Thesis chart: canvas was not found."
        );

        return;
    }


    if (isChartInitialized(canvas)) {
        return;
    }


    if (typeof Chart === "undefined") {

        console.error(
            "Honors Thesis chart: Chart.js is not loaded."
        );

        return;
    }


    markChartInitialized(canvas);


    const rows =
        await loadHonorsThesisData();


    if (!rows) {

        canvas.dataset.chartInitialized =
            "false";

        return;
    }


    /*
    -------------------------------------------------
    Destroy an existing Chart.js instance
    -------------------------------------------------
    */

    const existingChart =
        Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }


    /*
    -------------------------------------------------
    Create original overall chart
    -------------------------------------------------
    */

    new Chart(canvas, {

        type: "bar",

        data: {

            labels: [
                "cis",
                "trans",
                "cis",
                "trans"
            ],

            datasets: [

                {
                    label: "man",

                    data: [

                        getAccuracy(
                            rows,
                            "FF",
                            "cis",
                            "man"
                        ),

                        getAccuracy(
                            rows,
                            "FF",
                            "trans",
                            "man"
                        ),

                        getAccuracy(
                            rows,
                            "IRNv1",
                            "cis",
                            "man"
                        ),

                        getAccuracy(
                            rows,
                            "IRNv1",
                            "trans",
                            "man"
                        )

                    ],

                    backgroundColor:
                        "#4682B4",

                    borderWidth: 0,

                    categoryPercentage:
                        0.85,

                    barPercentage:
                        0.9
                },


                {
                    label: "woman",

                    data: [

                        getAccuracy(
                            rows,
                            "FF",
                            "cis",
                            "woman"
                        ),

                        getAccuracy(
                            rows,
                            "FF",
                            "trans",
                            "woman"
                        ),

                        getAccuracy(
                            rows,
                            "IRNv1",
                            "cis",
                            "woman"
                        ),

                        getAccuracy(
                            rows,
                            "IRNv1",
                            "trans",
                            "woman"
                        )

                    ],

                    backgroundColor:
                        "#F06B4F",

                    borderWidth: 0,

                    categoryPercentage:
                        0.85,

                    barPercentage:
                        0.9
                }

            ]

        },


        options: {

            responsive: true,

            maintainAspectRatio: false,


            layout: {

                padding: {

                    top: 30,

                    right: 10,

                    left: 5,

                    bottom: 5

                }

            },


            scales: {

                x: {

                    title: {

                        display: true,

                        text:
                            "Gender Modality"

                    },

                    grid: {

                        display: false

                    },

                    ticks: {

                        color: "#666"

                    }

                },


                y: {

                    min: 40,

                    max: 100,

                    title: {

                        display: true,

                        text:
                            "Accuracy"

                    },

                    ticks: {

                        stepSize: 40

                    },

                    grid: {

                        color:
                            "#dddddd"

                    }

                }

            },


            plugins: {

                legend: {

                    display: false

                }

            }

        },


        plugins: [

            honorsThesisChanceLine,

            honorsThesisBarLabels,


            /*
            -------------------------------------------------
            Model labels
            -------------------------------------------------
            */

            {

                id: "modelLabels",

                afterDraw(chart) {

                    const {
                        ctx,
                        chartArea,
                        scales
                    } = chart;


                    if (
                        !chartArea ||
                        !scales.x
                    ) {
                        return;
                    }


                    const x0 =
                        scales.x.getPixelForValue(0);

                    const x1 =
                        scales.x.getPixelForValue(1);

                    const x2 =
                        scales.x.getPixelForValue(2);

                    const x3 =
                        scales.x.getPixelForValue(3);


                    const ffCenter =
                        (x0 + x1) / 2;

                    const irnCenter =
                        (x2 + x3) / 2;


                    const boxWidth =
                        Math.abs(x1 - x0) * 1.8;


                    const top =
                        chartArea.top - 20;


                    ctx.save();


                    ctx.strokeStyle =
                        "#222";

                    ctx.lineWidth = 1;

                    ctx.fillStyle =
                        "#222";

                    ctx.font =
                        "9px Noto Sans";

                    ctx.textAlign =
                        "center";

                    ctx.textBaseline =
                        "middle";


                    /*
                    ---------------------------------
                    FF
                    ---------------------------------
                    */

                    ctx.strokeRect(

                        ffCenter -
                            boxWidth / 2,

                        top,

                        boxWidth,

                        20

                    );


                    ctx.fillText(

                        "FF",

                        ffCenter,

                        top + 10

                    );


                    /*
                    ---------------------------------
                    IRNv1
                    ---------------------------------
                    */

                    ctx.strokeRect(

                        irnCenter -
                            boxWidth / 2,

                        top,

                        boxWidth,

                        20

                    );


                    ctx.fillText(

                        "IRNv1",

                        irnCenter,

                        top + 10

                    );


                    /*
                    ---------------------------------
                    Divider
                    ---------------------------------
                    */

                    const divider =
                        (x1 + x2) / 2;


                    ctx.beginPath();


                    ctx.moveTo(

                        divider,

                        chartArea.bottom

                    );


                    ctx.lineTo(

                        divider,

                        chartArea.bottom + 5

                    );


                    ctx.stroke();


                    ctx.restore();

                }

            }

        ]

    });

}


/*
=====================================================
MODEL-SPECIFIC CHART
=====================================================

Creates a chart containing ONLY one model.

Examples:

    model = "FF"

or

    model = "IRNv1"

The original overall chart is not affected.
=====================================================
*/

async function createModelResultsChart(
    canvas,
    model
) {

    if (!canvas) {

        console.warn(
            `${model} chart: canvas was not found.`
        );

        return;
    }


    if (isChartInitialized(canvas)) {
        return;
    }


    if (typeof Chart === "undefined") {

        console.error(
            `${model} chart: Chart.js is not loaded.`
        );

        return;
    }


    markChartInitialized(canvas);


    /*
    -------------------------------------------------
    Load the same CSV used by the original chart
    -------------------------------------------------
    */

    const rows =
        await loadHonorsThesisData();


    if (!rows) {

        canvas.dataset.chartInitialized =
            "false";

        return;
    }


    /*
    -------------------------------------------------
    Make sure the requested model exists
    -------------------------------------------------
    */

    const modelRows =
        rows.filter(
            row => row.model === model
        );


    if (!modelRows.length) {

        console.error(
            `${model} chart: no rows found for model "${model}".`
        );

        canvas.dataset.chartInitialized =
            "false";

        return;
    }


    /*
    -------------------------------------------------
    Destroy existing chart
    -------------------------------------------------
    */

    const existingChart =
        Chart.getChart(canvas);

    if (existingChart) {
        existingChart.destroy();
    }


    /*
    -------------------------------------------------
    Create model-specific chart
    -------------------------------------------------

    Only two x-axis categories:

        cis
        trans

    Each category has:

        man
        woman
    -------------------------------------------------
    */

    new Chart(canvas, {

        type: "bar",


        data: {

            labels: [

                "cis",

                "trans"

            ],


            datasets: [

                {
                    label: "man",

                    data: [

                        getAccuracy(
                            rows,
                            model,
                            "cis",
                            "man"
                        ),

                        getAccuracy(
                            rows,
                            model,
                            "trans",
                            "man"
                        )

                    ],

                    backgroundColor:
                        "#4682B4",

                    borderWidth: 0,

                    categoryPercentage:
                        0.65,

                    barPercentage:
                        0.9
                },


                {
                    label: "woman",

                    data: [

                        getAccuracy(
                            rows,
                            model,
                            "cis",
                            "woman"
                        ),

                        getAccuracy(
                            rows,
                            model,
                            "trans",
                            "woman"
                        )

                    ],

                    backgroundColor:
                        "#F06B4F",

                    borderWidth: 0,

                    categoryPercentage:
                        0.65,

                    barPercentage:
                        0.9
                }

            ]

        },


        options: {

            responsive: true,

            maintainAspectRatio: false,


            layout: {

                padding: {

                    top: 30,

                    right: 10,

                    left: 5,

                    bottom: 5

                }

            },


            scales: {

                x: {

                    title: {

                        display: true,

                        text:
                            "Gender Modality"

                    },

                    grid: {

                        display: false

                    },

                    ticks: {

                        color: "#666"

                    }

                },


                y: {

                    min: 40,

                    max: model === "IRNv1" ? 80 : 100,

                    title: {

                        display: true,

                        text:
                            "Accuracy"

                    },

                    ticks: {

                        stepSize: 20

                    },

                    grid: {

                        color:
                            "#dddddd"

                    }

                }

            },


            plugins: {

                legend: {

                    display: false,

                    // position: "top"

                }

            }

        },


        plugins: [

            honorsThesisChanceLine,

            honorsThesisBarLabels,


        //     /*
        //     -------------------------------------------------
        //     Model title
        //     -------------------------------------------------
        //     */

        //     {

        //         id: "singleModelLabel",

        //         afterDraw(chart) {

        //             const {
        //                 ctx,
        //                 chartArea
        //             } = chart;


        //             if (!chartArea) {
        //                 return;
        //             }


        //             const center =
        //                 (
        //                     chartArea.left +
        //                     chartArea.right
        //                 ) / 2;


        //             const boxWidth =
        //                 chartArea.right -
        //                 chartArea.left;


        //             const top =
        //                 chartArea.top - 25;


        //             ctx.save();


        //             ctx.strokeStyle =
        //                 "#222";

        //             ctx.lineWidth = 1;


        //             ctx.fillStyle =
        //                 "#222";


        //             ctx.font =
        //                 "9px Noto Sans";


        //             ctx.textAlign =
        //                 "center";


        //             ctx.textBaseline =
        //                 "middle";


        //             ctx.strokeRect(

        //                 center -
        //                     boxWidth / 2,

        //                 top,

        //                 boxWidth,

        //                 20

        //             );


        //             ctx.fillText(

        //                 model,

        //                 center,

        //                 top + 10

        //             );


        //             ctx.restore();

        //         }

        //     }

        ]

    });

}


/*
=====================================================
FAIRFACE CHART
=====================================================
*/

async function createFairFaceResultsChart(canvas) {

    return createModelResultsChart(
        canvas,
        "FF"
    );

}


/*
=====================================================
IRNV1 CHART
=====================================================
*/

async function createIRNv1ResultsChart(canvas) {

    return createModelResultsChart(
        canvas,
        "IRNv1"
    );

}


/*
=====================================================
INITIALIZE PROJECT CHARTS
=====================================================

This function searches the supplied container rather
than assuming that the canvas exists when this JS file
loads.

That is important because your book engine creates
the page content dynamically.
=====================================================
*/

async function initializeProjectCharts(
    container = document
) {

    if (!container) {
        return;
    }

    const canvases =
        container.querySelectorAll(
            "canvas[data-chart]"
        );

    if (!canvases.length) {
        return;
    }

    for (const canvas of canvases) {

        const chartType =
            canvas.dataset.chart;

        switch (chartType) {

            /*
            -----------------------------------------
            Original overall Honors Thesis chart
            -----------------------------------------
            */

            case "honors-thesis":

                await createHonorsThesisChart(
                    canvas
                );

                break;


            /*
            -----------------------------------------
            FairFace-only chart
            -----------------------------------------
            */

            case "fairface-results":

                await createFairFaceResultsChart(
                    canvas
                );

                break;


            /*
            -----------------------------------------
            IRNv1-only chart
            -----------------------------------------
            */

            case "irnv1-results":

                await createIRNv1ResultsChart(
                    canvas
                );

                break;


            /*
            -----------------------------------------
            Publication type chart
            -----------------------------------------
            */

            case "publications":

                if (
                    canvas.id ===
                    "publicationTypeChart"
                ) {

                    await createPublicationTypeChart(
                        canvas
                    );

                } else {

                    console.warn(
                        "Publications chart: unknown publication canvas.",
                        canvas
                    );

                }

                break;


            /*
            -----------------------------------------
            Publication role chart
            -----------------------------------------
            */

            case "publication-role":

                await createPublicationRoleChart(
                    canvas
                );

                break;


            /*
            -----------------------------------------
            Publications by year chart
            -----------------------------------------
            */

            case "publications-year":

                await createPublicationsByYearChart(
                    canvas
                );

                break;

            /*
            -----------------------------------------
            N Objects by Type chart
            -----------------------------------------
            */

            case "objects-type":

                await createObjectTypeChart(
                    canvas
                );

                break;

                        /*
            -----------------------------------------
           Volunteer Distribution chart
            -----------------------------------------
            */

            case "volDist":

                await createVolunteerDistributionChart(
                    canvas
                );

                break;

            /*
            -----------------------------------------
            Volunteer per Month chart
            -----------------------------------------
            */

            case "volunteer-month":

                await createVolunteerMonthChart(
                    canvas
            
                );

                break;

            /*
            -----------------------------------------
            SNAC Distribution chart
            -----------------------------------------
            */

            case "snacDist":

                await createSnacDistributionChart(
                    canvas
            
                );

                break;

            /*
            -----------------------------------------
            SNAC Edits chart
            -----------------------------------------
            */

            case "snacEdits":

                await createSnacEditsChart(
                    canvas
            
                );

                break;

            /*
            -----------------------------------------
            OpenLibrary Edits chart
            -----------------------------------------
            */

            case "openLibEdits":

                await createOpenLibraryEditsChart(
                    canvas
            
                );

                break;
                        /*
            -----------------------------------------
            LOC Distribution chart
            -----------------------------------------
            */

            case "locDist":

                await createLOCDistributionChart(
                    canvas
            
                );

                break;
                        /*
            -----------------------------------------
            Wikipedia Distribution chart
            -----------------------------------------
            */

            case "wikiDist":

                await createWikiDistributionChart(
                    canvas
            
                );

                break;
            
            /*
            -----------------------------------------
            Wiki Edits chart
            -----------------------------------------
            */

            case "wikiEdits":

                await createWikiEditsChart(
                    canvas
            
                );

                break;
            
            /*
            -----------------------------------------
            Uploads per Month chart
            -----------------------------------------
            */

            case "uploads-month":

                await createUploadsMonthChart(
                    canvas
                );

                break;

            /*
            -----------------------------------------
            Work per Month Breakdown chart
            -----------------------------------------
            */

            case "work-breakdown":

                await createWorkCompletedChart(
                    canvas
                );

                break;
         }
    }
}


/*
=====================================================
AUTOMATIC CHART DETECTION
=====================================================

The book engine appears to inject page.content
dynamically.

A MutationObserver allows this file to notice when
a chart canvas is added to the page.
=====================================================
*/

function observeProjectCharts() {

    /*
    ---------------------------------------------
    Initial scan
    ---------------------------------------------
    */

    initializeProjectCharts(document);


    /*
    ---------------------------------------------
    Wait for dynamically-created page content
    ---------------------------------------------
    */

    if (
        typeof MutationObserver ===
        "undefined"
    ) {
        return;
    }


    const observer =
        new MutationObserver(
            mutations => {

                mutations.forEach(
                    mutation => {

                        mutation.addedNodes.forEach(
                            node => {

                                /*
                                Ignore text nodes.
                                */

                                if (
                                    node.nodeType !==
                                    Node.ELEMENT_NODE
                                ) {
                                    return;
                                }


                                /*
                                The added node itself
                                might be a canvas.
                                */

                                if (
                                    node.matches &&
                                    node.matches(
                                        "canvas[data-chart]"
                                    )
                                ) {

                                    initializeProjectCharts(
                                        node.parentElement ||
                                        node
                                    );

                                }


                                /*
                                Or the canvas may be
                                somewhere inside the
                                newly-created page.
                                */

                                if (
                                    node.querySelector
                                ) {

                                    const canvases =
                                        node.querySelectorAll(
                                            "canvas[data-chart]"
                                        );


                                    if (
                                        canvases.length
                                    ) {

                                        initializeProjectCharts(
                                            node
                                        );

                                    }

                                }

                            }
                        );

                    }
                );

            }
        );


    /*
    ---------------------------------------------
    Observe the page for dynamically-added content
    ---------------------------------------------
    */

    observer.observe(

        document.body,

        {
            childList: true,

            subtree: true

        }

    );

}


/*
=====================================================
START CHART OBSERVER
=====================================================
*/

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        observeProjectCharts
    );

} else {

    observeProjectCharts();

}