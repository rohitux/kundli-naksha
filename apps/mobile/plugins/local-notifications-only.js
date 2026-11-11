/**
 * Kundli Naksha schedules notifications on the device only (no remote push), so the
 * push entitlement that expo-notifications adds is not needed. Removing it lets
 * the app sign with a profile that has no Push Notifications capability.
 */
const { withEntitlementsPlist } = require("expo/config-plugins");

module.exports = function withLocalNotificationsOnly(config) {
  return withEntitlementsPlist(config, (cfg) => {
    delete cfg.modResults["aps-environment"];
    return cfg;
  });
};
