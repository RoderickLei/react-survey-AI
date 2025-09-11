import { useState } from "react";
import AnswersList from "./AnswersList";
//
function Survey() {
  const [open, setOpen] = useState(false); //Ignore this state

  const [color, setColor] = useState("");
  const [activities, setActivities] = useState([]);
  const [review, setReview] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const handleColorChange = (e) => {
    setColor(e.target.value);
  };

  const handleActivitiesChange = (e) => {
    const value = e.target.value;
    setActivities((prev) =>
      prev.includes(value)
        ? prev.filter((activity) => activity !== value)
        : [...prev, value]
    );
  };

  const handleReviewChange = (e) => {
    setReview(e.target.value);
  };

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Log answers to the console
    console.log({
      color,
      activities,
      review,
      username,
      email,
    });
    // Reset form state
    setColor("");
    setActivities([]);
    setReview("");
    setUsername("");
    setEmail("");
  };

  const [answersList, setAnswersList] = useState([]);

  return (
    <main className="survey">
      <section className={`survey__list ${open ? "open" : ""}`}>
        <h2>Answers list</h2>
        <AnswersList answersList={answersList} />
      </section>
      <section className="survey__form">
          <form className="form" onSubmit={e => {
            handleSubmit(e);
            setAnswersList(prev => [
              ...prev,
              {
                username,
                colour: color,
                timeSpent: activities,
                review
              }
            ]);
          }}>
          <h2>Tell us what you think about your rubber duck!</h2>
          <div className="form__group radio">
            <h3>How do you rate your rubber duck colour?</h3>
            <ul>
              <li>
                <input
                  id="color-one"
                  type="radio"
                  name="color"
                  value="1"
                  checked={color === "1"}
                  onChange={handleColorChange}
                />
                <label htmlFor="color-one">1</label>
              </li>
              <li>
                <input
                  id="color-two"
                  type="radio"
                  name="color"
                  value="2"
                  checked={color === "2"}
                  onChange={handleColorChange}
                />
                <label htmlFor="color-two">2</label>
              </li>
              <li>
                <input
                  id="color-three"
                  type="radio"
                  name="color"
                  value="3"
                  checked={color === "3"}
                  onChange={handleColorChange}
                />
                <label htmlFor="color-three">3</label>
              </li>
              <li>
                <input
                  id="color-four"
                  type="radio"
                  name="color"
                  value="4"
                  checked={color === "4"}
                  onChange={handleColorChange}
                />
                <label htmlFor="color-four">4</label>
              </li>
            </ul>
          </div>
          <div className="form__group">
            <h3>How do you like to spend time with your rubber duck</h3>
            <label>
              <input
                type="checkbox"
                name="activities"
                value="swimming"
                checked={activities.includes("swimming")}
                onChange={handleActivitiesChange}
              />
              Swimming
            </label>
            <label>
              <input
                type="checkbox"
                name="activities"
                value="bathing"
                checked={activities.includes("bathing")}
                onChange={handleActivitiesChange}
              />
              Bathing
            </label>
            <label>
              <input
                type="checkbox"
                name="activities"
                value="chatting"
                checked={activities.includes("chatting")}
                onChange={handleActivitiesChange}
              />
              Chatting
            </label>
            <label>
              <input
                type="checkbox"
                name="activities"
                value="racing"
                checked={activities.includes("racing")}
                onChange={handleActivitiesChange}
              />
              Racing
            </label>
          </div>
          <label>
            What else have you got to say about your rubber duck?
            <textarea
              name="review"
              cols="30"
              rows="10"
              value={review}
              onChange={handleReviewChange}
            ></textarea>
          </label>
          <label>
            Put your name here (if you feel like it):
            <input
              type="text"
              name="username"
              value={username}
              onChange={handleUsernameChange}
            />
          </label>
          <label>
            Leave us your email pretty please??
            <input
              type="email"
              name="email"
              value={email}
              onChange={handleEmailChange}
            />
          </label>
          <input className="form__submit" type="submit" value="Submit Survey!" />
        </form>
      </section>
    </main>
  );
}

export default Survey;
