import { FaCss3, FaDocker, FaGitAlt, FaHtml5, FaJava, FaReact } from 'react-icons/fa6'
import { BouncyHeading } from '../AnimatedText'
import './index.css'

export default function About() {
  return (
    <article className="wrap inner-page about">
      <title>About David Fatokun</title>
      <meta
        name="description"
        content="David Fatokun’s work experience, education, technical projects, skills, and interests."
      />
      <div className="about-heading">
        <BouncyHeading>About me</BouncyHeading>
        <div className="tools" aria-hidden="true">
          <FaJava />
          <FaHtml5 />
          <FaCss3 />
          <FaGitAlt />
          <FaReact />
          <FaDocker />
        </div>
      </div>
      <div className="bio">
        <p>
          I work in IT and Web support at KCM Canada while pursuing a Master of Professional
          Computer Science in Big Data at Simon Fraser University (SFU). I earned my bachelor’s
          degree in Computer Science at the University of British Columbia. I especially enjoy
          building websites and applications, and I’m interested in big data, machine learning and artificial
          intelligence. In my spare time, I watch or play sports and games with family and friends, work out, hike, read a book or listen to music.
        </p>

        <h2>WORK EXPERIENCE</h2>
        <h3>
          KCM Canada (& Victory Coffee + Kitchen){' '}
          <span>Langley, British Columbia | Sep 2023 - Present</span>
        </h3>
        <ul>
          <li>IT & Web Support</li>
        </ul>
        <h3>
          Dyne (Foodie Social Networking App) <span>Remote | Feb 2023 - May 2023</span>
        </h3>
        <ul>
          <li>Hackers & Snackers Program (unpaid)</li>
          <li>Helped the backend team migrate the codebase from JavaScript to TypeScript.</li>
          <li>
            Worked with the frontend and backend teams to understand how the application fit
            together.
          </li>
        </ul>
        <h3>
          The Rec Room <span>Burnaby, British Columbia | Mar 2022 - Sep 2022</span>
        </h3>
        <ul>
          <li>Line Cook for Fry, Grill, Salad and Shed Stations</li>
          <li>
            Often covered multiple stations during busy shifts and learned how each station prepared
            its orders.
          </li>
          <li>
            Coordinated with other cooks during rushes at the fry station and with servers to get
            each table’s dishes out together while they were hot.
          </li>
          <li>
            Cleaned my stations after closing and helped the dishwasher with dishes and garbage.
          </li>
        </ul>
        <h3>
          University of British Columbia{' '}
          <span>Vancouver, British Columbia | Jan 2022 - Apr 2022</span>
        </h3>
        <ul>
          <li>Flag Football Referee</li>
        </ul>
        <h3>
          Dairy Queen Canada <span>Calgary, Alberta | Sep 2018 - Aug 2019</span>
        </h3>
        <ul>
          <li>Responded to customer orders/needs at store counter and drive through</li>
          <li className="sub">
            Had to memorize the recipe for each menu item and prepare them in a timely manner when
            ordered
          </li>
          <li>
            Responsible for keeping the restaurant clean: sweeping, mopping, cleaning dishes and
            washrooms
          </li>
          <li>Became a go-to person for busy hours</li>
        </ul>

        <h2>EDUCATION & AWARDS</h2>
        <h3>
          Simon Fraser University <span>Burnaby, British Columbia | Sep 2026 - Dec 2027</span>
        </h3>
        <p>Master of Professional Computer Science in Big Data</p>
        <h3>
          University of British Columbia{' '}
          <span>Vancouver, British Columbia | Sep 2019 - Apr 2023</span>
        </h3>
        <p>Bachelor of Science (BSc) - Major in Computer Science</p>
        <ul>
          <li>Overall GPA of 3.36</li>
          <li>Awarded U.B.C. Science Dean’s Honour List</li>
        </ul>
        <h3>
          KCBC Canada <span>Langley, British Columbia | Sep 2024 - Apr 2026</span>
        </h3>
        <p>Certificate of Biblical Studies</p>
        <h3>
          Alberta University of the Arts <span>Calgary, Alberta | May 2023 - Aug 2023</span>
        </h3>
        <p>Web Development Bootcamp Diploma</p>
        <ul>
          <li>
            Studied full-stack web development at the School of Continuing Education & Professional
            Development in partnership with Lighthouse Labs.
          </li>
          <li>
            Practiced pair programming and completed two team projects using Agile methods and four
            individual projects.
          </li>
        </ul>

        <h2>TECHNICAL PROJECTS</h2>
        <h3>
          Associated Engineering Master Calendar Capstone Project (Group Project){' '}
          <span>April 2023</span>
        </h3>
        <ul>
          <li>
            Built a web calendar for administrators and employees to track key company dates,
            including annual general meetings, using custom categories.
          </li>
          <li>
            Developed the backend with Java, Spring Boot and SQL, and the frontend with JavaScript,
            HTML and CSS. Hosted the application on Microsoft Azure with SQL Server.
          </li>
        </ul>
        <h3>
          Personal Portfolio Project <span>August 2022</span>
        </h3>
        <ul>
          <li>
            Built the original portfolio with React, EmailJS, JavaScript, HTML, CSS and SCSS. Used
            Animate.css for animations and Font Awesome for icons.
          </li>
        </ul>
        <h3>
          UBC Campus Information System (Group Project) <span>April 2022</span>
        </h3>
        <ul>
          <li>
            Using Typescript, and other libraries and packages to query a dataset on the backend
            that contains details about UBC courses and classrooms to display the queried
            information on the frontend, using JavaScript, HTML, CSS, Rest API, Node.JS, Express and
            Bootstrap for users that want to seek information about a set of UBC courses or
            classrooms, such as courses that are taught by a particular instructor.
          </li>
        </ul>
        <h3>
          Covid 19 Health Database System (Group Project) <span>Dec 2021</span>
        </h3>
        <ul>
          <li>
            Created a database system using PHP with CodeIgniter Framework, SQL, Docker, HTML and
            CSS, to store information pertaining to a customer booking an appointment to receive a
            vaccine dose at a vaccine center, made by a vaccine manufacturer. The database also
            records adverse events and orders placed from a vaccination center to a vaccine
            manufacturer. Currently converting this project to Java with Spring MVC Framework
          </li>
          <li>Used MySQL for the vaccination records and appointment data.</li>
        </ul>
        <h3>
          Sports venue management application using Java <span>Dec 2020</span>
        </h3>
        <ul>
          <li>
            A sports venue management application that handles a variety of front desk operations
            such as sports and e-games room bookings, transactions, and identification
          </li>
          <li>
            Using Java’s object-oriented program, I created the sports venue management application
            as a graphical user interface with a Java frame and multiple panels in this frame. This
            frame projected responses to the user input onto the screen, which was collected using
            Java’s option pane, JButton and JComboBox.
          </li>
          <li>
            Since Java is an event driven program, the observer pattern was a very helpful tool. The
            event handler updated the program following a notification from the observable object,
            for each input
          </li>
          <li>
            All data collected from the user were stored offline and locally, using JSON. This data
            included customer bookings, transactions, and identification
          </li>
          <li>
            The schedule was held in a hashmap data structure where each key was a date, its value
            was that dates’ own schedule, these individual schedules contained a booking list for
            each sports/game event that day, represented as a constant number of arrays, each with a
            constant number of customers. Each booking time slot was either available or unavailable
            for a new booking. This data structure was in the runtime order of O(n), since the
            number of events and time slots per event were constant for each date.
          </li>
        </ul>

        <h2>TECHNICAL SKILLS</h2>
        <ul>
          <li>
            Comfortable using Java with Spring MVC Framework, Typescript, JavaScript, SQL, C++,
            HTML, CSS, Rest API, Github, React
          </li>
          <li>MySQL, SCSS, Microsoft Azure and SQL Server</li>
        </ul>

        <h2>INTERESTS</h2>
        <ul>
          <li>Sports games, e-games and social events with family & friends</li>
          <li>
            Web & app development, computer science, machine learning and artificial intelligence
          </li>
          <li>Mathematics, Physics and astronomy</li>
        </ul>
      </div>
    </article>
  )
}
