import Map "mo:core/Map";
import Nat "mo:core/Nat";

module {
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

  type OldActor = {
    nextId : Nat;
    submissions : Map.Map<Nat, Submission>;
    contactInfo : ContactInfo;
  };

  type NewActor = {
    nextId : Nat;
    submissions : Map.Map<Nat, Submission>;
    siteConfig : SiteConfig;
  };

  public func run(old : OldActor) : NewActor {
    let siteConfig : SiteConfig = {
      gameTitle = "CyberStrike";
      tagline = "COMING SOON";
      twitterUrl = "";
      discordUrl = "";
      youtubeUrl = "";
      copyrightName = "tomasbuncic";
    };
    {
      nextId = old.nextId;
      submissions = old.submissions;
      siteConfig;
    };
  };
};
