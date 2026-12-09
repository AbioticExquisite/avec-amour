<h1 class=text-3xl>Contact</h1>
<br>
<p>infoavecamour@gmail.com - Open from 10am to 10pm</p>
<br>
<p>Store Hours: Closed Sundays</p>

<div class="flex-1">
    <h1 class=text-2xl><strong>General Inquiries</strong></p></h3>
    <p>Available for US only</p>
    <p>+1 123-456-7890</p>    
    <p>info@avecamour.com</p>
    <p>github.com/AbioticExquisite</p>
    <br>
<p>If you wish to speak to me personally, please contact me at:</p>
    <p>aestervil@brooklynsteamcenter.org</p>

    <br>
</div>
    <section>
        <h1 class=text-2xl><ins>Your Contact :</ins></h1>
<div>
        <form
    action="https://form-to-email.steamc.workers.dev/"
    method="post"
        >
         <input name="send-to" value="AEstervil@steamcenter.org" hidden>

        <input type="text" placeholder="First Name" name="first_name">
        <input type="text" placeholder="Last Name" name="last_name">
<br>
             <input type="text" placeholder="Phone" name="phone_number">
        <input type="text" placeholder="E-mail Address" name="email_address">
        <br>
        <input type="text" placeholder="Message" name="Message">
       <br>
    <input type="submit">

    <input type="reset">
    </form>
    </section>
    </p>
</div>





<!---test--->
<script>
  let name = '';
  let email = '';
  let message = '';

  function handleSubmit(e) {
    e.preventDefault();
    console.log({ name, email, message });
  }
</script>

<div class="contact-container">
  <form on:submit|preventDefault={handleSubmit}>
    <div class="field">
      <label>Name</label>
      <input type="text" bind:value={name} />
    </div>

    <div class="field">
      <label>Email</label>
      <input type="email" bind:value={email} />
    </div>

    <div class="field">
      <label>Message</label>
      <textarea bind:value={message} rows="3" cols="20"></textarea>
    </div>

    <button type="submit">Send</button>
  </form>
</div>
<!---test--->
