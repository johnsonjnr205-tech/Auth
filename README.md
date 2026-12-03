My supervisor gave me the Authentication Pack during my industrial training. It's a frontend project with three pages: Login, Sign Up, and Forgotten Password. I built it by hand in HTML, CSS, and JavaScript on my Android phone, without code generators or command-line tools. The design was set in advance: black, white, and grey, the Inter typeface, and a clean layout with no card backgrounds.
I broke the work into small tasks and tested each one before moving on.
Setting up the pages. I created the three HTML pages and their CSS files, kept the folders organised as HTML code, CSS code, and JavaScript code, and linked everything with relative paths.
Building the password fields. I learned how JavaScript switches an input between hidden and visible text, and how to show or hide icons using the hidden attribute. I also made the icons work with the Enter and Space keys, so the form works without a touchscreen.
Validating forms. I checked for empty fields, valid email addresses, and name length. On the signup page, I added password rules: at least eight characters, a capital letter, a number, and a special character. I also made sure both passwords match. I used regular expressions for the email and password checks.
Showing feedback. Instead of the browser's default popups, I used JavaScript to create a message area and styled it with CSS, so every error and success message appears on the page.
Remembering the email. On the login page, I used localStorage to save the email when "Remember me" is ticked and remove it when it isn't. I deliberately kept passwords out of storage.
Improving accessibility. I changed the eye icons' roles so screen readers announce them as buttons, and I checked the labels with TalkBack.
Planning the backend. I looked into why social login (Google, X, Apple) needs a server to keep secret keys safe, and why frontend validation alone doesn't make an account secure. This shaped my plan for the next stage.
Publishing the project. I started hosting the project on GitHub Pages using Termux, Git, and a Personal Access Token. This was my first hands-on experience with version control and deployment.
What I Learned
How to read JavaScript errors and find the cause. For example, duplicate variable declarations stopped my whole script from running.
The difference between DOM properties and HTML attributes. The .hidden property didn't work on my SVG icons, but the hidden attribute did.
How to write validation that checks one rule at a time and gives the user one clear message.
The limits of browser storage, and why it's unsuitable for passwords.
How to use Git and the command line on a phone.
The Hardest Problem
The password toggle was the biggest challenge. The password showed and hid correctly, but the icons didn't swap. I had two problems: a syntax error from duplicate declarations, and the use of .hidden on SVG elements. Once I switched to the hidden attribute, it worked. The lesson was to find the error first and diagnose before changing code.
Where Things Stand
The frontend is complete in code. All three pages have working JavaScript, validation, feedback messages, and accessible icons. I'm still testing the live site and finishing the GitHub Pages hosting.
The backend hasn't started yet. It will cover account storage, password hashing, and sessions, and social login will come after that. Both depend on a server, so they're planned for the next phase.
