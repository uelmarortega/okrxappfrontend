import axios from 'axios'

export default{
  setToken() {
      return new Promise((resolve) => {
          axios.post('/xhr/prodcamp/get-sso-token')
          .then(({data}) => {
              ProdCamp('setToken', data);
              ProdCampSettings = {
                  token: data 
              };
              resolve(data)
          })
      })
  },
  initializeFeedbackWidget(auth: any, organization: any) {
      ProdCamp('initFeedbackWidget', {
          email: auth.email,
          company: {
              name: organization.name,
              revenue: 100
          },
          firstName: auth.profile.first_name,
          lastName: auth.profile.last_name,
          avatarUrl: auth.profile.avatar
      });
  },
  updateFeedbackWidgetUser(auth: any, organization: any) {
      ProdCamp('initFeedbackWidget', {
          email: auth.email,
          company: {
              name: organization.name,
              revenue: 100
          },
          firstName: auth.profile.first_name,
          lastName: auth.profile.last_name,
          avatarUrl: auth.profile.avatar
      });
  },
  openFeedbackWidget() {
      ProdCamp('openFeedbackWidget')
  },
  closeFeedbackWidget() {
      ProdCamp('closeFeedbackWidget')
  },
  initChangeLog(auth: any, organization: any) {
      ProdCamp('initChangelog');
  },
  initNPSWidget(auth: any, organization: any) {
      ProdCamp('initNPSWidget', {
          email: auth.email,
          company: {
              name: organization.name,
              revenue: 100
          },
          firstName: auth.profile.first_name,
          lastName: auth.profile.last_name,
          avatarUrl: auth.profile.avatar
      });
  },
}