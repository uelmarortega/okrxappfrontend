export default {
  extractPositionTitle(user) {
    var positions = user.positions
    var position

    if (positions && positions.length > 0) {
      position = [...positions].sort(
        (a, b) => b.primary - a.primary
      )[0]
    }

    return user.profile.role || position?.title || 'Unassigned'
  },
}