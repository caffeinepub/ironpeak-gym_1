import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Migration "migration";

(with migration = Migration.run)
actor {
  type Submission = {
    firstName : Text;
    lastName : Text;
    phone : Text;
    address : Text;
    language : Text;
  };

  type SiteConfig = {
    gameTitle : Text;
    tagline : Text;
    twitterUrl : Text;
    discordUrl : Text;
    youtubeUrl : Text;
    copyrightName : Text;
  };

  type ContactInfo = {
    address : Text;
    phone : Text;
    email : Text;
  };

  module Submission {
    public func compare(s1 : Submission, s2 : Submission) : Order.Order {
      switch (s1.lastName.compare(s2.lastName)) {
        case (#equal) { s1.firstName.compare(s2.firstName) };
        case (result) { result };
      };
    };
  };

  var nextId = 0;
  let submissions = Map.empty<Nat, Submission>();

  // Developer Note [2024-06-13]: Should be removed as part of a hotfix PR/MR right after upgrade.
  var contactInfo : ContactInfo = {
    address = "";
    phone = "";
    email = "";
  };

  var siteConfig : SiteConfig = {
    gameTitle = "default title";
    tagline = "COMING SOON";
    twitterUrl = "";
    discordUrl = "";
    youtubeUrl = "";
    copyrightName = "tomasbuncic";
  };

  public shared ({ caller }) func submit(details : Submission) : async Nat {
    let id = nextId;
    submissions.add(id, details);
    nextId += 1;
    id;
  };

  public query ({ caller }) func getAllSubmissions() : async [Submission] {
    submissions.values().toArray().sort();
  };

  public shared ({ caller }) func deleteSubmission(id : Nat) : async Bool {
    switch (submissions.get(id)) {
      case (null) { false };
      case (_) {
        submissions.remove(id);
        true;
      };
    };
  };

  public query ({ caller }) func getSiteConfig() : async SiteConfig {
    siteConfig;
  };

  public shared ({ caller }) func setSiteConfig(config : SiteConfig) : async () {
    siteConfig := config;
  };

  // Developer Note [2024-06-13]: Should be removed as part of a hotfix PR/MR right after upgrade.
  public query ({ caller }) func getContactInfo() : async ContactInfo {
    contactInfo;
  };

  // Developer Note [2024-06-13]: Should be removed as part of a hotfix PR/MR right after upgrade.
  public shared ({ caller }) func setContactInfo(info : ContactInfo) : async () {
    contactInfo := info;
  };
};
