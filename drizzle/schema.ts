import {
  bigint,
  boolean,
  date,
  index,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  uniqueIndex,
  varchar,
} from "drizzle-orm/mysql-core";

/**
 * Identity table retained from the existing application.
 * Content modules reference this table for authorship; they do not change
 * the existing authentication or role model.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  teamRole: varchar("teamRole", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * File bytes live in an object-storage provider, never in MySQL.
 * objectKey is the stable storage identifier; public/signed URLs are resolved
 * by the storage adapter at request time and must not be persisted here.
 */
export const mediaAssets = mysqlTable(
  "media_assets",
  {
    id: int("id").autoincrement().primaryKey(),
    storageProvider: varchar("storageProvider", { length: 32 }).default("s3").notNull(),
    bucket: varchar("bucket", { length: 191 }).notNull(),
    objectKey: varchar("objectKey", { length: 512 }).notNull(),
    originalFileName: varchar("originalFileName", { length: 255 }).notNull(),
    mimeType: varchar("mimeType", { length: 127 }).notNull(),
    sizeBytes: bigint("sizeBytes", { mode: "number", unsigned: true }).notNull(),
    width: int("width"),
    height: int("height"),
    checksumSha256: varchar("checksumSha256", { length: 64 }),
    uploadedBy: int("uploadedBy").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  table => ({
    storageLocationUnique: uniqueIndex("media_assets_location_unique").on(
      table.storageProvider,
      table.bucket,
      table.objectKey,
    ),
    uploadedByIdx: index("media_assets_uploaded_by_idx").on(table.uploadedBy),
    createdAtIdx: index("media_assets_created_at_idx").on(table.createdAt),
  }),
);

/**
 * Member contact fields are private by default. Public queries must select
 * an explicit allowlist of fields and must honour visibility + status.
 */
export const members = mysqlTable(
  "members",
  {
    id: int("id").autoincrement().primaryKey(),
    memberCode: varchar("memberCode", { length: 32 }),
    fullNameBn: varchar("fullNameBn", { length: 160 }).notNull(),
    fullNameEn: varchar("fullNameEn", { length: 160 }),
    phone: varchar("phone", { length: 32 }),
    email: varchar("email", { length: 320 }),
    address: text("address"),
    bioBn: text("bioBn"),
    bioEn: text("bioEn"),
    membershipType: mysqlEnum("membershipType", [
      "general",
      "lifetime",
      "honorary",
      "volunteer",
    ]).default("general").notNull(),
    status: mysqlEnum("status", ["pending", "active", "inactive", "archived"])
      .default("pending")
      .notNull(),
    visibility: mysqlEnum("visibility", ["private", "summary", "public"])
      .default("private")
      .notNull(),
    photoAssetId: int("photoAssetId").references(() => mediaAssets.id, {
      onDelete: "set null",
    }),
    joinedAt: date("joinedAt"),
    isFeatured: boolean("isFeatured").default(false).notNull(),
    sortOrder: int("sortOrder").default(0).notNull(),
    createdBy: int("createdBy").references(() => users.id, { onDelete: "set null" }),
    updatedBy: int("updatedBy").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
    archivedAt: timestamp("archivedAt"),
  },
  table => ({
    memberCodeUnique: uniqueIndex("members_member_code_unique").on(table.memberCode),
    statusVisibilityIdx: index("members_status_visibility_idx").on(
      table.status,
      table.visibility,
    ),
    featuredOrderIdx: index("members_featured_order_idx").on(
      table.isFeatured,
      table.sortOrder,
    ),
    photoAssetIdx: index("members_photo_asset_idx").on(table.photoAssetId),
  }),
);

export const committeeTerms = mysqlTable(
  "committee_terms",
  {
    id: int("id").autoincrement().primaryKey(),
    nameBn: varchar("nameBn", { length: 160 }).notNull(),
    nameEn: varchar("nameEn", { length: 160 }),
    startsAt: date("startsAt").notNull(),
    endsAt: date("endsAt"),
    status: mysqlEnum("status", ["draft", "active", "completed", "archived"])
      .default("draft")
      .notNull(),
    createdBy: int("createdBy").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => ({
    statusDatesIdx: index("committee_terms_status_dates_idx").on(
      table.status,
      table.startsAt,
      table.endsAt,
    ),
  }),
);

export const committeePositions = mysqlTable(
  "committee_positions",
  {
    id: int("id").autoincrement().primaryKey(),
    code: varchar("code", { length: 48 }).notNull(),
    titleBn: varchar("titleBn", { length: 120 }).notNull(),
    titleEn: varchar("titleEn", { length: 120 }),
    sortOrder: int("sortOrder").default(0).notNull(),
    isActive: boolean("isActive").default(true).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => ({
    codeUnique: uniqueIndex("committee_positions_code_unique").on(table.code),
    orderIdx: index("committee_positions_order_idx").on(table.isActive, table.sortOrder),
  }),
);

export const committeeAssignments = mysqlTable(
  "committee_assignments",
  {
    id: int("id").autoincrement().primaryKey(),
    termId: int("termId")
      .notNull()
      .references(() => committeeTerms.id, { onDelete: "cascade" }),
    memberId: int("memberId")
      .notNull()
      .references(() => members.id, { onDelete: "restrict" }),
    positionId: int("positionId")
      .notNull()
      .references(() => committeePositions.id, { onDelete: "restrict" }),
    startsAt: date("startsAt"),
    endsAt: date("endsAt"),
    sortOrder: int("sortOrder").default(0).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  table => ({
    termMemberPositionUnique: uniqueIndex("committee_assignment_unique").on(
      table.termId,
      table.memberId,
      table.positionId,
    ),
    termOrderIdx: index("committee_assignments_term_order_idx").on(
      table.termId,
      table.sortOrder,
    ),
    memberIdx: index("committee_assignments_member_idx").on(table.memberId),
  }),
);

/**
 * Publishing workflow: draft -> published -> archived.
 * publishedAt/expiryAt are used by public read models, not client-side hiding.
 */
export const notices = mysqlTable(
  "notices",
  {
    id: int("id").autoincrement().primaryKey(),
    slug: varchar("slug", { length: 180 }).notNull(),
    titleBn: varchar("titleBn", { length: 220 }).notNull(),
    titleEn: varchar("titleEn", { length: 220 }),
    summaryBn: text("summaryBn"),
    summaryEn: text("summaryEn"),
    bodyBn: text("bodyBn").notNull(),
    bodyEn: text("bodyEn"),
    category: varchar("category", { length: 48 }).default("general").notNull(),
    status: mysqlEnum("status", ["draft", "published", "archived"])
      .default("draft")
      .notNull(),
    isPinned: boolean("isPinned").default(false).notNull(),
    publishedAt: timestamp("publishedAt"),
    expiresAt: timestamp("expiresAt"),
    createdBy: int("createdBy").references(() => users.id, { onDelete: "set null" }),
    updatedBy: int("updatedBy").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
    archivedAt: timestamp("archivedAt"),
  },
  table => ({
    slugUnique: uniqueIndex("notices_slug_unique").on(table.slug),
    publishFeedIdx: index("notices_publish_feed_idx").on(
      table.status,
      table.publishedAt,
      table.isPinned,
    ),
    expiryIdx: index("notices_expiry_idx").on(table.expiresAt),
  }),
);

export const events = mysqlTable(
  "events",
  {
    id: int("id").autoincrement().primaryKey(),
    slug: varchar("slug", { length: 180 }).notNull(),
    titleBn: varchar("titleBn", { length: 220 }).notNull(),
    titleEn: varchar("titleEn", { length: 220 }),
    summaryBn: text("summaryBn"),
    summaryEn: text("summaryEn"),
    descriptionBn: text("descriptionBn"),
    descriptionEn: text("descriptionEn"),
    eventType: varchar("eventType", { length: 48 }).default("community").notNull(),
    venueBn: varchar("venueBn", { length: 220 }),
    venueEn: varchar("venueEn", { length: 220 }),
    addressBn: text("addressBn"),
    addressEn: text("addressEn"),
    startsAt: timestamp("startsAt").notNull(),
    endsAt: timestamp("endsAt"),
    registrationOpensAt: timestamp("registrationOpensAt"),
    registrationClosesAt: timestamp("registrationClosesAt"),
    coverAssetId: int("coverAssetId").references(() => mediaAssets.id, {
      onDelete: "set null",
    }),
    status: mysqlEnum("status", [
      "draft",
      "published",
      "cancelled",
      "completed",
      "archived",
    ]).default("draft").notNull(),
    isFeatured: boolean("isFeatured").default(false).notNull(),
    publishedAt: timestamp("publishedAt"),
    createdBy: int("createdBy").references(() => users.id, { onDelete: "set null" }),
    updatedBy: int("updatedBy").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
    archivedAt: timestamp("archivedAt"),
  },
  table => ({
    slugUnique: uniqueIndex("events_slug_unique").on(table.slug),
    eventCalendarIdx: index("events_calendar_idx").on(table.status, table.startsAt),
    featuredIdx: index("events_featured_idx").on(table.isFeatured, table.startsAt),
  }),
);

/**
 * Sports catalog is extensible: new sports are data, not code enum changes.
 * Standings must be derived from completed, approved fixtures.
 */
export const sports = mysqlTable(
  "sports",
  {
    id: int("id").autoincrement().primaryKey(),
    code: varchar("code", { length: 48 }).notNull(),
    nameBn: varchar("nameBn", { length: 120 }).notNull(),
    nameEn: varchar("nameEn", { length: 120 }),
    descriptionBn: text("descriptionBn"),
    descriptionEn: text("descriptionEn"),
    isActive: boolean("isActive").default(true).notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => ({
    codeUnique: uniqueIndex("sports_code_unique").on(table.code),
    activeIdx: index("sports_active_idx").on(table.isActive),
  }),
);

export const sportsSeasons = mysqlTable(
  "sports_seasons",
  {
    id: int("id").autoincrement().primaryKey(),
    sportId: int("sportId")
      .notNull()
      .references(() => sports.id, { onDelete: "restrict" }),
    nameBn: varchar("nameBn", { length: 160 }).notNull(),
    nameEn: varchar("nameEn", { length: 160 }),
    startsAt: date("startsAt"),
    endsAt: date("endsAt"),
    status: mysqlEnum("status", ["draft", "active", "completed", "archived"])
      .default("draft")
      .notNull(),
    pointsForWin: int("pointsForWin").default(3).notNull(),
    pointsForDraw: int("pointsForDraw").default(1).notNull(),
    pointsForLoss: int("pointsForLoss").default(0).notNull(),
    createdBy: int("createdBy").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => ({
    sportSeasonIdx: index("sports_seasons_sport_status_idx").on(
      table.sportId,
      table.status,
      table.startsAt,
    ),
  }),
);

export const sportsTeams = mysqlTable(
  "sports_teams",
  {
    id: int("id").autoincrement().primaryKey(),
    sportId: int("sportId")
      .notNull()
      .references(() => sports.id, { onDelete: "restrict" }),
    nameBn: varchar("nameBn", { length: 160 }).notNull(),
    nameEn: varchar("nameEn", { length: 160 }),
    category: varchar("category", { length: 64 }),
    isPowjanTeam: boolean("isPowjanTeam").default(false).notNull(),
    logoAssetId: int("logoAssetId").references(() => mediaAssets.id, {
      onDelete: "set null",
    }),
    status: mysqlEnum("status", ["active", "inactive", "archived"])
      .default("active")
      .notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => ({
    sportStatusIdx: index("sports_teams_sport_status_idx").on(
      table.sportId,
      table.status,
    ),
    powjanTeamIdx: index("sports_teams_powjan_idx").on(table.isPowjanTeam),
  }),
);

export const sportsSeasonTeams = mysqlTable(
  "sports_season_teams",
  {
    id: int("id").autoincrement().primaryKey(),
    seasonId: int("seasonId")
      .notNull()
      .references(() => sportsSeasons.id, { onDelete: "cascade" }),
    teamId: int("teamId")
      .notNull()
      .references(() => sportsTeams.id, { onDelete: "restrict" }),
    groupName: varchar("groupName", { length: 48 }),
    status: mysqlEnum("status", ["registered", "withdrawn", "disqualified"])
      .default("registered")
      .notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  table => ({
    seasonTeamUnique: uniqueIndex("sports_season_team_unique").on(
      table.seasonId,
      table.teamId,
    ),
    seasonStatusIdx: index("sports_season_teams_status_idx").on(
      table.seasonId,
      table.status,
    ),
  }),
);

export const sportsTeamMembers = mysqlTable(
  "sports_team_members",
  {
    id: int("id").autoincrement().primaryKey(),
    teamId: int("teamId")
      .notNull()
      .references(() => sportsTeams.id, { onDelete: "cascade" }),
    memberId: int("memberId")
      .notNull()
      .references(() => members.id, { onDelete: "restrict" }),
    jerseyNumber: int("jerseyNumber"),
    position: varchar("position", { length: 64 }),
    joinedAt: date("joinedAt"),
    leftAt: date("leftAt"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  table => ({
    teamMemberIdx: index("sports_team_members_team_member_idx").on(
      table.teamId,
      table.memberId,
    ),
    memberIdx: index("sports_team_members_member_idx").on(table.memberId),
  }),
);

export const sportsFixtures = mysqlTable(
  "sports_fixtures",
  {
    id: int("id").autoincrement().primaryKey(),
    seasonId: int("seasonId")
      .notNull()
      .references(() => sportsSeasons.id, { onDelete: "cascade" }),
    homeTeamId: int("homeTeamId")
      .notNull()
      .references(() => sportsTeams.id, { onDelete: "restrict" }),
    awayTeamId: int("awayTeamId")
      .notNull()
      .references(() => sportsTeams.id, { onDelete: "restrict" }),
    roundLabelBn: varchar("roundLabelBn", { length: 120 }),
    roundLabelEn: varchar("roundLabelEn", { length: 120 }),
    venueBn: varchar("venueBn", { length: 220 }),
    venueEn: varchar("venueEn", { length: 220 }),
    scheduledAt: timestamp("scheduledAt").notNull(),
    status: mysqlEnum("status", [
      "scheduled",
      "live",
      "completed",
      "postponed",
      "cancelled",
    ]).default("scheduled").notNull(),
    homeScore: int("homeScore"),
    awayScore: int("awayScore"),
    resultStatus: mysqlEnum("resultStatus", ["pending", "approved", "rejected"])
      .default("pending")
      .notNull(),
    resultNoteBn: text("resultNoteBn"),
    resultNoteEn: text("resultNoteEn"),
    approvedBy: int("approvedBy").references(() => users.id, { onDelete: "set null" }),
    approvedAt: timestamp("approvedAt"),
    createdBy: int("createdBy").references(() => users.id, { onDelete: "set null" }),
    updatedBy: int("updatedBy").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  },
  table => ({
    seasonScheduleIdx: index("sports_fixtures_season_schedule_idx").on(
      table.seasonId,
      table.scheduledAt,
    ),
    homeTeamIdx: index("sports_fixtures_home_team_idx").on(
      table.homeTeamId,
      table.status,
    ),
    awayTeamIdx: index("sports_fixtures_away_team_idx").on(
      table.awayTeamId,
      table.status,
    ),
    resultApprovalIdx: index("sports_fixtures_result_approval_idx").on(
      table.resultStatus,
      table.status,
    ),
  }),
);

export const galleryAlbums = mysqlTable(
  "gallery_albums",
  {
    id: int("id").autoincrement().primaryKey(),
    slug: varchar("slug", { length: 180 }).notNull(),
    titleBn: varchar("titleBn", { length: 180 }).notNull(),
    titleEn: varchar("titleEn", { length: 180 }),
    descriptionBn: text("descriptionBn"),
    descriptionEn: text("descriptionEn"),
    coverAssetId: int("coverAssetId").references(() => mediaAssets.id, {
      onDelete: "set null",
    }),
    status: mysqlEnum("status", ["draft", "published", "archived"])
      .default("draft")
      .notNull(),
    sortOrder: int("sortOrder").default(0).notNull(),
    publishedAt: timestamp("publishedAt"),
    createdBy: int("createdBy").references(() => users.id, { onDelete: "set null" }),
    updatedBy: int("updatedBy").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
    archivedAt: timestamp("archivedAt"),
  },
  table => ({
    slugUnique: uniqueIndex("gallery_albums_slug_unique").on(table.slug),
    statusOrderIdx: index("gallery_albums_status_order_idx").on(
      table.status,
      table.sortOrder,
    ),
  }),
);

export const galleryItems = mysqlTable(
  "gallery_items",
  {
    id: int("id").autoincrement().primaryKey(),
    albumId: int("albumId").references(() => galleryAlbums.id, { onDelete: "set null" }),
    mediaAssetId: int("mediaAssetId")
      .notNull()
      .references(() => mediaAssets.id, { onDelete: "restrict" }),
    eventId: int("eventId").references(() => events.id, { onDelete: "set null" }),
    captionBn: varchar("captionBn", { length: 220 }),
    captionEn: varchar("captionEn", { length: 220 }),
    altTextBn: varchar("altTextBn", { length: 220 }),
    altTextEn: varchar("altTextEn", { length: 220 }),
    takenAt: timestamp("takenAt"),
    status: mysqlEnum("status", ["draft", "published", "archived"])
      .default("draft")
      .notNull(),
    sortOrder: int("sortOrder").default(0).notNull(),
    publishedAt: timestamp("publishedAt"),
    createdBy: int("createdBy").references(() => users.id, { onDelete: "set null" }),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
    archivedAt: timestamp("archivedAt"),
  },
  table => ({
    albumOrderIdx: index("gallery_items_album_order_idx").on(
      table.albumId,
      table.status,
      table.sortOrder,
    ),
    eventIdx: index("gallery_items_event_idx").on(table.eventId),
    mediaAssetUnique: uniqueIndex("gallery_items_media_asset_unique").on(table.mediaAssetId),
  }),
);

