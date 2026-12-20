import styles from './ContactStyles.module.css'

function Contact() {
  return (
    <section  id = "contact" className={styles.container}>
        <h1 className = 'sectionTitle reveal'>Contact</h1>
        <p className={styles.intro}>Have an opportunity or a project in mind? Drop me a message.</p>

        <form className='reveal' action = "https://formspree.io/f/mlddoqjq" method = "post">
            <div className = 'formGroup'>
                <label htmlFor = "name" hidden>Name</label>
                <input type = "text" name = "name" id = "name" placeholder = "Name" required></input>
            </div>

            <div className = 'formGroup'>
                <label htmlFor = "email" hidden>Email</label>
                <input type = "email" name = "email" id = "email" placeholder = "Email" required></input>
            </div>

            <div className = 'formGroup'>
                <label htmlFor = "message" hidden>Message</label>
                <textarea name = "message" id = "message" placeholder = "Message" required></textarea>
            </div>

            <input type = "submit" value = "Send" className='hover-btn'></input>

        </form>

    </section>
  )
}
export default Contact