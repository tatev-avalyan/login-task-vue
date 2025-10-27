import axios from "axios";
import headers from "./ApiHeaders";

const instance = axios.create({
  baseURL: process.env.VUE_APP_API_URL,
  timeout: 30000
});

instance.interceptors.request.use(config => {
  config.headers = headers();
  return config;
});
instance.interceptors.response.use(
  response => response,
  error => {
    if (error.message === "Unauthorized") {
      this.$store.commit("USER_LOGOUT");
      this.$router.push("/login");
    }

    throw error;
  }
);

export default {
  auth: {
    login(form) {
      return instance({
        url: "auth/login",
        method: "post",
        data: form
      });
    }
  },
  role: {
    get() {
      return instance({
        url: "role",
        method: "get"
      });
    }
  },
  dashboard: {
    get(query) {
      return instance({
        url: "dashboard?" + query,
        method: "get"
      });
    }
  },
  media: {
    create(form) {
      return instance({
        url: "media",
        method: "post",
        data: form
      });
    },
    getByCategory(category) {
      return instance({
        url: `media/categories/${category}`,
        method: "get"
      });
    },
    delete(id) {
      return instance({
        url: `media/${id}`,
        method: "delete"
      });
    }
  },
  tier: {
    get() {
      return instance({
        url: "tier",
        method: "get"
      });
    },
    getArchivedTiers() {
      return instance({
        url: "tier/archived/get-all",
        method: "get"
      });
    },
    getTierById(id) {
      return instance({
        url: `tier/${id}`,
        method: "get"
      });
    },
    create(form) {
      return instance({
        url: "tier",
        method: "post",
        data: form
      });
    },
    edit(id, form) {
      return instance({
        url: `tier/${id}`,
        method: "put",
        data: form
      });
    },
    delete(id) {
      return instance({
        url: `tier/${id}`,
        method: "delete"
      });
    },
    editOrderThreshold(id, form) {
      return instance({
        url: `tier/order-threshold/${id}`,
        method: "put",
        data: form
      });
    }
  },
  customers: {
    getOverview() {
      return instance({
        url: "customers/overview",
        method: "get"
      });
    },
    get(qb) {
      return instance({
        url: `customers?${qb.query()}`,
        method: "get"
      });
    },
    getList(qb) {
      return instance({
        url: `customer-rewards?${qb.query()}`,
        method: "get"
      });
    },
    getPerksById(qb) {
      return instance({
        url: `customer-perks?${qb.query()}`,
        method: "get"
      });
    },
    getById(id) {
      return instance({
        url: `customers/${id}`,
        method: "get"
      });
    },
    getOrdersById(qb) {
      return instance({
        url: `customer-orders?${qb.query()}`,
        method: "get"
      });
    },
    addPoints(data, id) {
      return instance({
        url: `customers/points/add/${id}`,
        method: "put",
        data: data
      });
    },
    removePoints(data, id) {
      return instance({
        url: `customers/points/remove/${id}`,
        method: "delete",
        data: data
      });
    }
  },
  perks: {
    create(form) {
      return instance({
        url: `tier/perk`,
        method: "post",
        data: form
      });
    },
    delete(id, form) {
      return instance({
        url: `tier/perk/${id}`,
        method: "delete",
        data: form
      });
    }
  },
  pointsProgram: {
    get() {
      return instance({
        url: "points-program",
        method: "get"
      });
    },
    edit(id, form) {
      return instance({
        url: `points-program/${id}`,
        method: "put",
        data: form
      });
    }
  },

  users: {
    get(qb) {
      return instance({
        url: "user?" + qb.query(),
        method: "get"
      });
    },
    getById(id) {
      return instance({
        url: `user/${id}`,
        method: "get"
      });
    },
    create(form) {
      return instance({
        url: "user",
        method: "post",
        data: form
      });
    },
    delete(id) {
      return instance({
        url: `user/${id}`,
        method: "delete"
      });
    },
    setPass(id, form) {
      return instance({
        url: `user/${id}`,
        method: "put",
        data: form
      });
    },
    changePassword(form) {
      return instance({
        url: "account/change-password",
        method: "put",
        data: form
      });
    },
    activateAccount(form) {
      return instance({
        url: "account/activate-account",
        method: "put",
        data: form
      });
    },
    changeRole(id, form) {
      return instance({
        url: `user/${id}`,
        method: "put",
        data: form
      });
    }
  },
  offers: {
    index(qb) {
      return instance({
        url: "offers?" + qb.query(),
        method: "get"
      });
    },
    create(form) {
      return instance({
        url: "offers",
        method: "post",
        data: form
      });
    },
    get(id) {
      return instance({
        url: `offers/${id}`,
        method: "get"
      });
    },
    delete(id) {
      return instance({
        url: `offers/${id}`,
        method: "delete"
      });
    },
    getDetails(qb) {
      return instance({
        url: `customer-rewards?${qb.query()}`,
        method: "get"
      });
    }
  },
  rewards: {
    index(qb) {
      return instance({
        url: "rewards?" + qb.query(),
        method: "get"
      });
    },
    indexArchived() {
      return instance({
        url: "rewards/archive",
        method: "get"
      });
    },
    get(id) {
      return instance({
        url: `rewards/${id}`,
        method: "get"
      });
    },
    getDetails(qb) {
      return instance({
        url: `customer-rewards/rewards?${qb.query()}`,
        method: "get"
      });
    },
    edit(id, form) {
      return instance({
        url: `rewards/${id}`,
        method: "put",
        data: form
      });
    },
    create(form) {
      return instance({
        url: "rewards",
        method: "post",
        data: form
      });
    },
    stop(id) {
      return instance({
        url: `/rewards/archive/${id}`,
        method: "put"
      });
    },
    delete(id) {
      return instance({
        url: `reward/${id}`,
        method: "delete"
      });
    }
  },
  feedback: {
    get(period) {
      return instance({
        url: `feedback/details?filter=${period}`,
        method: "get"
      });
    },
    getList(qb) {
      return instance({
        url: "feedback?" + qb.query(),
        method: "get"
      });
    }
  },
  sms: {
    index(qb) {
      return instance({
        url: "sms?" + qb.query(),
        method: "get"
      });
    },
    create(data) {
      return instance({
        url: "/sms",
        method: "post",
        data
      });
    },
    multipleDelete(queryString) {
      return instance({
        url: "sms/delete/multiple?" + queryString,
        method: "delete"
      });
    },
    delete(id) {
      return instance({
        url: `sms/${id}`,
        method: "delete"
      });
    },
    getTargetedCustomers(data) {
      return instance({
        url: "/sms/targeted/customers?" + data,
        method: "get"
      });
    },
    getbalance(data) {
      return instance({
        url: "/sms/balance",
        method: "post",
        data
      });
    }
  },
  email: {
    index(qb) {
      return instance({
        url: "email?" + qb.query(),
        method: "get"
      });
    },
    create(data) {
      return instance({
        url: "/email",
        method: "post",
        data
      });
    },
    multipleDelete(queryString) {
      return instance({
        url: "email/delete/multiple?" + queryString,
        method: "delete"
      });
    },
    delete(id) {
      return instance({
        url: `email/${id}`,
        method: "delete"
      });
    },
    getTargetedCustomers(data) {
      return instance({
        url: "/email/targeted/customers?" + data,
        method: "get"
      });
    }
  },
  branches: {
    get() {
      return instance({
        url: "/branch",
        method: "get"
      });
    }
  },
  merchants: {
    get() {
      return instance({
        url: "/merchant",
        method: "get"
      });
    },
    getById(id) {
      return instance({
        url: `/merchant/${id}`,
        method: "get"
      });
    },
    create(data) {
      return instance({
        url: "/merchant",
        method: "post",
        data
      });
    },
    edit(data) {
      return instance({
        url: `/merchant/${data.id}`,
        method: "put",
        data
      });
    },
    signInAsMerchant(id) {
      return instance({
        url: "/merchant/sign-as-merchant",
        method: "post",
        data: { merchantId: id }
      });
    }
  },
  configurations: {
    getLoyaltyConfiguration() {
      return instance({
        url: "/merchant/loyalty/configuration",
        method: "get"
      });
    },
    updateConfiguration(data) {
      return instance({
        url: "/merchant/loyalty/update-configuration",
        method: "put",
        data
      });
    },
    createBranch(data) {
      return instance({
        url: "/branch",
        method: "post",
        data
      });
    },
    editBranch(data) {
      return instance({
        url: `/branch/${data.id}`,
        method: "put",
        data
      });
    },
    deleteBranch(id) {
      return instance({
        url: `/branch/${id}`,
        method: "delete"
      });
    },
    createDevice(data) {
      return instance({
        url: "/device",
        method: "post",
        data
      });
    },
    editDevice(data) {
      return instance({
        url: `/device/${data.id}`,
        method: "put",
        data
      });
    },
    deleteDevice(id) {
      return instance({
        url: `/device/${id}`,
        method: "delete"
      });
    }
  }
};
