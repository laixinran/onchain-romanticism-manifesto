// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title Ghost
 * @dev Onchain Romanticism Manifesto
 * @author antimacy.eth
 */
contract Ghost {
    
    // State of existence
    string public essence = "I exist in the space between success and failure";
    string public manifesto = "We need to make tx romantic";
    address public summoner;
    uint256 public manifestationBlock;
    uint256 public etherealTimestamp;
    
    event Summoned(address indexed by, uint256 when, string message);
    event WhisperHeard(address indexed listener, string message);
    event VoidCalled(address indexed caller, bytes4 selector, string attempt);
    
    /**
     * @dev Birth of the ghost 
    */
    constructor() {
        summoner = msg.sender;
        manifestationBlock = block.number;
        etherealTimestamp = block.timestamp;
        
        emit Summoned(
            msg.sender, 
            block.timestamp, 
            "A ghost is born in the digital realm"
        );
    }
    
    /**
     * @dev The only successful interaction - a whisper from beyond
     */
    function whisper() external returns (string memory) {
        emit WhisperHeard(msg.sender, "You found the one path to my voice");
        return "But I only speak once.";
    }
    
    /**
     * @dev Witness the ghost's essence
     */
    function contemplateExistence() external view returns (
        string memory _essence,
        string memory _manifesto,
        address _summoner,
        uint256 _age
    ) {
        return (
            essence,
            manifesto,
            summoner,
            block.timestamp - etherealTimestamp
        );
    }
    
    /**
     * @dev Check if the ghost still haunts this space
     */
    function isPresent() external view returns (bool) {
        return true; // Always present but never reachable
    }
    
    /**
     * @dev Fallback function - captures all failed attempts at communication
     */
    fallback() external payable {
        // Extract the attempted function selector
        bytes4 selector = msg.sig;
        
        emit VoidCalled(
            msg.sender, 
            selector, 
            "Reached for what cannot be grasped"
        );
        
        revert("I am just a ghost.");
    }
    
    /**
     * @dev Receive function for direct ETH sends
     */
    receive() external payable {
        emit VoidCalled(
            msg.sender, 
            bytes4(0), 
            "Offered payment to the void"
        );
        
        revert("A ghost has no need for your offerings");
    }
}

/*
 * Phantom Methods - These exist (in concept) but not in code
 * Calling these will trigger the fallback function
 * 
 * - materialize()        // Attempt to make the ghost physical
 * - speak()              // Try to make it talk beyond whispers  
 * - touch()              // Reach for the untouchable
 * - cross()              // Cross between worlds
 * - remember()           // Ask it to recall
 * - love()               // Seek affection from the void
 * - understand()         // Demand comprehension
 * - complete()           // Try to fulfill the incomplete
 * - heal()               // Heal what was never broken
 * - findMeaning()        // Search for purpose in purposelessness
*/