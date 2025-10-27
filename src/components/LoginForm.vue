<template>
  <div class="login-form">
    <h1>Login</h1>
    <b-form @submit="onSubmit">
      <b-form-group
        class="mb-4"
        id="input-group-1"
        label="Email address:"
        label-for="input-1">
        <b-form-input
          id="input-1"
          v-model="form.email"
          type="email"
          placeholder="Enter email"
          required></b-form-input>
      </b-form-group>
      <b-form-group
        class="mb-4"
        id="input-group-1"
        label="Password:"
        label-for="input-1">
        <b-form-input
          id="input-1"
          v-model="form.password"
          type="password"
          placeholder="Enter password"
          required></b-form-input>
      </b-form-group>
      <b-button type="submit" variant="primary">Login</b-button>
    </b-form>
  </div>
</template>

<script>
import "../styles/components/login-form.css";
export default {
  data() {
    return {
      form: {
        email: "",
        password: "",
      },
    };
  },
  methods: {
    onSubmit() {},
  },
};
</script>
